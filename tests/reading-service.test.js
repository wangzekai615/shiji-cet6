const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { once } = require('node:events');
const { fetchSearch, ReadingService } = require('../reading-service');
const { createApp } = require('../news-server');

const longText = Array.from({ length: 14 }, (_, i) => `Education researchers say that careful reading helps students understand complex ideas and connect evidence across paragraphs. This example sentence explains the topic and gives learners a useful context for practice ${i}.`).join(' ');
const payload = { content: [
  { title: 'Education and the habit of reading', url: 'https://www.chinadaily.com.cn/a/202701/01/WSabc123.html', publishTime: Date.parse('2027-01-01T08:00:00+08:00'), plainText: longText },
  { title: 'A second reading article', url: 'https://www.chinadaily.com.cn/a/202701/01/WSabc456.html', publishTime: Date.parse('2027-01-01T07:00:00+08:00'), plainText: longText },
  { title: 'A third reading article', url: 'https://www.chinadaily.com.cn/a/202701/01/WSabc789.html', publishTime: Date.parse('2027-01-01T06:00:00+08:00'), plainText: longText }
] };
const fetchImpl = async url => { assert.match(url, /newssearch\.chinadaily\.com\.cn\/rest\/en\/search/); return new Response(JSON.stringify(payload), { status: 200, headers: { 'content-type': 'application/json' } }); };

(async () => {
  const parsed = await fetchSearch({ name: 'China Daily · Education', keywords: 'education' }, fetchImpl);
  assert.equal(parsed.length, 3);
  assert.equal(parsed[0].source, 'China Daily · Education');
  assert.equal(parsed[0].online, true);
  assert.equal(parsed[0].text, undefined);
  assert.ok(parsed[0].excerpt.length <= 221);
  assert.ok(parsed[0].wordCount >= 250);
  const folder = await fs.mkdtemp(path.join(os.tmpdir(), 'shiji-reading-'));
  try {
  const service = new ReadingService({ file: path.join(folder, 'reading-cache.json'), now: () => new Date('2027-01-01T10:00:00+08:00'), searches: [
    { name: 'China Daily · Education', keywords: 'education' }
  ], fetchImpl });
  await service.init();
  const result = await service.refresh();
  assert.equal(result.items.length, 3);
  assert.equal(result.target, 3);
  assert.equal(result.status, 'ready');
  const saved = JSON.parse(await fs.readFile(path.join(folder, 'reading-cache.json'), 'utf8'));
  assert.equal(saved.items[0].articleUrl, parsed[0].articleUrl);
  assert.equal(saved.items[0].text, undefined);

  const rejected = await fetchSearch({ keywords: 'education' }, async () => new Response(JSON.stringify({ content: [
    { ...payload.content[0], url: 'https://evil.test/a/202701/01/WSabc.html' },
    { ...payload.content[0], url: 'https://www.chinadaily.com.cn.evil.test/a/202701/01/WSabc.html' },
    { ...payload.content[0], url: 'javascript:alert(1)' },
    { ...payload.content[0], plainText: 'Too short for a reading task.' },
    { ...payload.content[0], plainText: 'word '.repeat(1500) },
    { ...payload.content[0], publishTime: 'not-a-date' }
  ] })));
  assert.equal(rejected.length, 0, 'Unsafe, undated and unsuitable articles must be excluded');

  let clock = new Date('2027-01-01T10:00:00+08:00');
  let failed = false;
  let calls = 0;
  const sixArticles = Array.from({ length: 6 }, (_, index) => ({
    ...payload.content[index % 3],
    title: `Reading article ${index}`,
    url: `https://www.chinadaily.com.cn/a/202701/01/WSdaily${index}.html`
  }));
  const mixedFetch = async url => {
    calls++;
    if (failed || new URL(url).searchParams.get('keywords') === 'culture') throw new Error('Offline fixture');
    return new Response(JSON.stringify({ content: [...sixArticles, sixArticles[0]] }));
  };
  const daily = new ReadingService({ file: path.join(folder, 'daily.json'), now: () => clock, fetchImpl: mixedFetch,
    searches: [{ name: 'Education', keywords: 'education' }, { name: 'Culture', keywords: 'culture' }] });
  const first = await daily.refresh();
  assert.equal(first.items.length, 3);
  assert.equal(first.sourceStatus[0].ok, true);
  assert.equal(first.sourceStatus[1].ok, false);
  assert.equal(first.newCount, 3);
  assert.equal(daily.state.archive.length, 6, 'Duplicate URLs must not create duplicate articles');
  assert.equal(daily.due(), false);
  assert.deepEqual((await daily.refresh()).items.map(x => x.id), first.items.map(x => x.id), 'Keep today’s reading stable');
  clock = new Date('2027-01-02T00:01:00+08:00');
  assert.equal(daily.due(), true);
  const second = await daily.refresh();
  assert.equal(second.items.length, 3);
  assert.ok(second.items.every(item => !first.items.some(old => old.id === item.id)), 'Prefer articles never selected before');
  assert.equal(second.newCount, 3);
  assert.equal(second.archive.length, 3);

  failed = true;
  clock = new Date('2027-01-03T00:01:00+08:00');
  const offline = await daily.refresh();
  assert.equal(offline.status, 'stale');
  assert.equal(offline.batchDate, '2027-01-02');
  assert.deepEqual(offline.items, second.items, 'Outages must preserve the last successful selection');
  assert.equal(daily.due(), false, 'Failed updates must observe the retry interval across midnight');
  const restored = new ReadingService({ file: path.join(folder, 'daily.json'), now: () => clock, fetchImpl: mixedFetch });
  await restored.init();
  assert.deepEqual(restored.snapshot().items, second.items);

  const server = createApp({ due: () => false, snapshot: () => ({ status: 'ready' }) }, daily);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const before = calls;
    const origin = `http://127.0.0.1:${server.address().port}`;
    const response = await fetch(`${origin}/api/reading/today`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).items.length, 3);
    assert.equal(calls, before, 'API must reuse the cache until refresh is due');
    assert.equal((await fetch(`${origin}/reading-client.js`)).status, 200);
    await fetch(`${origin}/api/reading/today?refresh=1`);
    assert.equal(calls, before + 2, 'Explicit refresh must check both configured topics');
  } finally { await new Promise(resolve => server.close(resolve)); }
  console.log('reading service passed: source isolation, daily rotation, cache recovery, filtering, and HTTP route');
  } finally { await fs.rm(folder, { recursive: true, force: true }); }
})().catch(error => { console.error(error); process.exitCode = 1; });
