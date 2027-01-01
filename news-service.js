const fs = require('node:fs/promises');
const path = require('node:path');

const TIME_ZONE = 'Asia/Shanghai';
const FEEDS = [
  { name: 'VOA Learning English', url: 'https://learningenglish.voanews.com/podcast/?count=30&zoneId=1579', site: 'https://learningenglish.voanews.com/' },
  { name: 'NPR News Now', url: 'https://feeds.npr.org/500005/podcast.xml', site: 'https://www.npr.org/podcasts/500005/npr-news-now' },
  { name: 'NPR Up First', url: 'https://feeds.npr.org/510318/podcast.xml', site: 'https://www.npr.org/podcasts/510318/up-first' }
];
function dayKey(date = new Date()) { return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date); }
function safeHttps(value) { try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''; } catch { return ''; } }
function decodeXml(text = '') {
  return String(text).replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (entity, code) => {
    if (code[0] !== '#') return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[code.toLowerCase()];
    const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : '';
  });
}
function plainText(value = '') { return decodeXml(value).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
function tag(block, name) { return block.match(new RegExp(`<${name}\\b[^>]*>([^]*?)<\\/${name}>`, 'i'))?.[1] || ''; }
function attr(block, name) { return decodeXml(block.match(new RegExp(`\\s${name}\\s*=\\s*(["'])([^]*?)\\1`, 'i'))?.[2] || ''); }
function parseFeed(xml, feed) {
  if (!/<rss\b/i.test(xml) || /<!DOCTYPE|<!ENTITY/i.test(xml)) throw new Error('不是受支持的 RSS 订阅');
  const channel = xml.split(/<item\b/i)[0];
  const channelLink = safeHttps(plainText(tag(channel, 'link'))) || feed.site;
  const items = [];
  for (const match of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const block = match[1];
    const title = plainText(tag(block, 'title')).slice(0, 500);
    const enclosures = [...block.matchAll(/<(?:enclosure|media:content)\b[^>]*>/gi)].map(match => match[0]);
    const enclosure = enclosures.find(value => /^audio\//i.test(attr(value, 'type')) || /\.(mp3|m4a|wav|ogg)(?:\?|$)/i.test(attr(value, 'url')));
    const audio = safeHttps(attr(enclosure || '', 'url'));
    const publishedAt = new Date(plainText(tag(block, 'pubDate')));
    if (!title || !audio || !Number.isFinite(publishedAt.getTime())) continue;
    const articleUrl = safeHttps(plainText(tag(block, 'link'))) || channelLink;
    const guid = plainText(tag(block, 'guid'));
    items.push({ id: `${feed.name}:${guid || audio}`, title, source: feed.name, audio, articleUrl, text: plainText(tag(block, 'description') || tag(block, 'content:encoded')).slice(0, 2400), textKind: 'summary', translation: '', questions: [], publishedAt: publishedAt.toISOString(), online: true });
  }
  return items;
}
async function fetchFeed(feed, fetchImpl = fetch) {
  const response = await fetchImpl(feed.url, { signal: AbortSignal.timeout(12000), headers: { 'User-Agent': 'Shiji-CET6-PersonalReader/1.0', Accept: 'application/rss+xml, application/xml, text/xml' } });
  if (!response.ok) throw new Error(`订阅源响应 ${response.status}`);
  const reader = response.body.getReader(); const chunks = []; let size = 0;
  try { while (true) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > 2 * 1024 * 1024) throw new Error('订阅内容过大'); chunks.push(Buffer.from(value)); } } finally { await reader.cancel().catch(() => {}); }
  return parseFeed(Buffer.concat(chunks).toString('utf8'), feed);
}
class NewsService {
  constructor({ file, feeds = FEEDS, fetchImpl = fetch, now = () => new Date(), retryMs = 60 * 60 * 1000 } = {}) { this.file = file; this.feeds = feeds; this.fetchImpl = fetchImpl; this.now = now; this.retryMs = retryMs; this.state = { version: 1, date: '', updatedAt: null, lastAttemptAt: null, items: [], archive: [], sourceStatus: [] }; this.pending = null; }
  async init() { try { const saved = JSON.parse(await fs.readFile(this.file, 'utf8')); const valid = item => item && typeof item.id === 'string' && typeof item.title === 'string' && safeHttps(item.audio) && safeHttps(item.articleUrl) && Number.isFinite(Date.parse(item.publishedAt)); if (saved.version === 1) this.state = { ...this.state, ...saved, items: (saved.items || []).filter(valid).slice(0, 5), archive: (saved.archive || []).filter(valid).slice(0, 240) }; } catch (error) { if (error.code !== 'ENOENT') console.warn('新闻缓存无法读取，将重新获取。'); } }
  due() { return this.state.date !== dayKey(this.now()) || !this.state.lastAttemptAt || this.now().getTime() - Date.parse(this.state.lastAttemptAt) >= this.retryMs; }
  snapshot() { const requestedDate = dayKey(this.now()); const current = this.state.date === requestedDate; return { date: requestedDate, batchDate: this.state.date || null, timeZone: TIME_ZONE, updatedAt: this.state.updatedAt, lastAttemptAt: this.state.lastAttemptAt, target: 5, refreshing: Boolean(this.pending), status: !this.state.items.length ? 'unavailable' : !current ? 'stale' : this.state.items.length < 5 ? 'partial' : 'ready', items: this.state.items, sourceStatus: this.state.sourceStatus, archive: this.state.archive.filter(item => !this.state.items.some(current => current.id === item.id)).slice(0, 70) }; }
  refresh() { if (this.pending) return this.pending; this.pending = this.collect().finally(() => { this.pending = null; }); return this.pending; }
  async collect() {
    const now = this.now(); const date = dayKey(now); const previous = this.state;
    const outcomes = await Promise.allSettled(this.feeds.map(feed => fetchFeed(feed, this.fetchImpl))); const received = [];
    const sourceStatus = outcomes.map((result, index) => { const name = this.feeds[index].name; if (result.status === 'fulfilled') { received.push(...result.value); return { source: name, ok: result.value.length > 0, count: result.value.length, error: result.value.length ? '' : '未发现有效音频条目' }; } return { source: name, ok: false, count: 0, error: result.reason?.name === 'TimeoutError' ? '连接超时' : '暂时无法读取订阅源' }; });
    const recent = item => Date.parse(item.publishedAt) <= now.getTime() + 3600000 && Date.parse(item.publishedAt) >= now.getTime() - 21 * 86400000;
    const prior = [...previous.items, ...previous.archive]; const importedIds = new Set(prior.map(item => item.id)); const unique = new Map();
    for (const item of [...prior, ...received]) { if (!recent(item)) continue; const old = prior.find(old => old.id === item.id); unique.set(item.id, { ...item, firstImportedOn: old?.firstImportedOn || date }); }
    const archive = [...unique.values()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 240); let items = previous.date === date ? previous.items.filter(recent) : [];
    const candidates = [...archive.filter(item => !importedIds.has(item.id)), ...archive]; for (const item of candidates) if (items.length < 5 && !items.some(current => current.id === item.id)) items.push(item);
    const hadResponse = sourceStatus.some(source => source.ok); const next = { version: 1, date: hadResponse ? date : previous.date, updatedAt: hadResponse ? now.toISOString() : previous.updatedAt, lastAttemptAt: now.toISOString(), items: hadResponse ? items : previous.items, archive, sourceStatus };
    await fs.mkdir(path.dirname(this.file), { recursive: true }); const temporary = this.file + '.tmp'; await fs.writeFile(temporary, JSON.stringify(next, null, 2), 'utf8'); await fs.rename(temporary, this.file); this.state = next; return this.snapshot();
  }
}
module.exports = { FEEDS, TIME_ZONE, dayKey, safeHttps, parseFeed, fetchFeed, NewsService };
