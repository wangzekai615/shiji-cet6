const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { parseFeed, NewsService } = require('../news-service');

const feed = { name: 'NPR News Now', site: 'https://www.npr.org/', url: 'https://feeds.example.test/news.xml' };
const xml = `<rss><channel><link>https://www.npr.org/</link>${Array.from({ length: 6 }, (_, i) => `<item><title>Headline ${i}</title><link>https://www.npr.org/story/${i}</link><guid>episode-${i}</guid><pubDate>Wed, 30 Dec 2026 0${i}:12:35 +0000</pubDate><description><![CDATA[Short summary ${i}]]></description><enclosure type="audio/mpeg" url="https://cdn.example.test/${i}.mp3"/></item>`).join('')}</channel></rss>`;
const parsed = parseFeed(xml, feed);
assert.equal(parsed.length, 6);
assert.equal(parsed[0].audio, 'https://cdn.example.test/0.mp3');
assert.equal(parsed[0].source, 'NPR News Now');
assert.equal(parsed[0].text, 'Short summary 0');

(async () => {
  const folder = await fs.mkdtemp(path.join(os.tmpdir(), 'shiji-news-'));
  const service = new NewsService({ file: path.join(folder, 'news-cache.json'), feeds: [feed], now: () => new Date('2026-12-30T20:00:00+08:00'), fetchImpl: async () => new Response(xml, { status: 200, headers: { 'content-type': 'application/rss+xml' } }) });
  await service.init();
  const result = await service.refresh();
  assert.equal(result.status, 'ready');
  assert.equal(result.items.length, 5);
  assert.equal(result.target, 5);
  const saved = JSON.parse(await fs.readFile(path.join(folder, 'news-cache.json'), 'utf8'));
  assert.equal(saved.items.length, 5);
  console.log('news service contract passed: RSS parsing, five-item daily cache, and validation');
})().catch(error => { console.error(error); process.exitCode = 1; });
