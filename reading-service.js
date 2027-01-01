const fs = require('node:fs/promises');
const path = require('node:path');

const TIME_ZONE = 'Asia/Shanghai';
const SEARCHES = [
  { name: 'China Daily · Education', keywords: 'education' },
  { name: 'China Daily · Culture', keywords: 'culture' },
  { name: 'China Daily · Technology', keywords: 'technology' },
  { name: 'China Daily · Society', keywords: 'society' },
  { name: 'China Daily · Environment', keywords: 'environment' }
];
const SEARCH_ENDPOINT = 'https://newssearch.chinadaily.com.cn/rest/en/search';

function dayKey(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(date);
}

function safeHttps(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
}

function safeArticleUrl(value) {
  const href = safeHttps(value);
  if (!href) return '';
  try {
    const url = new URL(href);
    if (!(url.hostname === 'chinadaily.com.cn' || url.hostname.endsWith('.chinadaily.com.cn'))) return '';
    if (!/^\/a\/\d{6}\/\d{2}\/[A-Za-z0-9_-]+\.html$/i.test(url.pathname)) return '';
    return url.href;
  } catch { return ''; }
}

function decodeEntities(value = '') {
  return String(value).replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (entity, code) => {
    if (code[0] !== '#') return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }[code.toLowerCase()];
    const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : '';
  });
}

function cleanText(value = '') {
  return decodeEntities(value).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function articleDate(value) {
  const date = typeof value === 'number' || /^\d+$/.test(String(value || ''))
    ? new Date(Number(value)) : new Date(value);
  return Number.isFinite(date.getTime()) ? date : null;
}

function metrics(text) {
  const words = text.match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g) || [];
  const sentences = text.split(/[.!?]+/).map(part => part.match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g)?.length || 0).filter(Boolean);
  const wordCount = words.length;
  const avgSentenceWords = sentences.length ? Math.round(wordCount / sentences.length * 10) / 10 : wordCount;
  const estimatedMinutes = Math.max(1, Math.ceil(wordCount / 145));
  const level = wordCount >= 250 && avgSentenceWords >= 11 ? '六级泛读参考' : '六级基础泛读';
  return { wordCount, avgSentenceWords, estimatedMinutes, level };
}

function makeExcerpt(text) {
  const clean = cleanText(text);
  if (clean.length <= 220) return clean;
  const cut = clean.slice(0, 220);
  const boundary = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  return `${(boundary > 80 ? cut.slice(0, boundary + 1) : cut).trim()}…`;
}

function searchUrl(search) {
  const url = new URL(SEARCH_ENDPOINT);
  url.searchParams.set('keywords', search.keywords);
  url.searchParams.set('sort', 'dp');
  url.searchParams.set('page', '0');
  url.searchParams.set('curType', 'story');
  return url.href;
}

async function fetchSearch(search, fetchImpl = fetch) {
  const response = await fetchImpl(searchUrl(search), {
    signal: AbortSignal.timeout(12000),
    headers: { 'User-Agent': 'Shiji-CET6-Reading/1.0', Accept: 'application/json' }
  });
  if (!response.ok) throw new Error(`China Daily 搜索响应 ${response.status}`);
  const reader = response.body.getReader();
  const chunks = []; let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 3 * 1024 * 1024) throw new Error('搜索结果过大');
      chunks.push(Buffer.from(value));
    }
  } finally { await reader.cancel().catch(() => {}); }
  const body = Buffer.concat(chunks).toString('utf8');
  let payload;
  try { payload = JSON.parse(body); } catch { throw new Error('搜索结果不是有效 JSON'); }
  if (!Array.isArray(payload.content)) throw new Error('搜索结果缺少文章列表');
  const result = [];
  for (const raw of payload.content) {
    const articleUrl = safeArticleUrl(raw.url || raw.articleUrl || raw.link);
    const title = cleanText(raw.title || raw.highlightTitle).slice(0, 300);
    const publishedAt = articleDate(raw.publishTime || raw.created || raw.updated || raw.pubDateStr);
    const source = search.name || 'China Daily';
    const text = cleanText(raw.plainText || raw.content || raw.highlightContent || raw.summary || '');
    if (!articleUrl || !title || !publishedAt || !text || text.length < 60) continue;
    const stat = metrics(text);
    if (stat.wordCount < 250 || stat.wordCount > 1300 || stat.avgSentenceWords < 11 || stat.avgSentenceWords > 32) continue;
    result.push({
      id: `chinadaily:${articleUrl}`,
      title,
      source,
      articleUrl,
      publishedAt: publishedAt.toISOString(),
      excerpt: makeExcerpt(text),
      wordCount: stat.wordCount,
      avgSentenceWords: stat.avgSentenceWords,
      estimatedMinutes: stat.estimatedMinutes,
      level: stat.level,
      topic: search.keywords,
      online: true
    });
  }
  return result;
}

class ReadingService {
  constructor({ file, searches = SEARCHES, fetchImpl = fetch, now = () => new Date(), retryMs = 30 * 60 * 1000 } = {}) {
    this.file = file;
    this.searches = searches;
    this.fetchImpl = fetchImpl;
    this.now = now;
    this.retryMs = retryMs;
    this.state = { version: 1, date: '', updatedAt: null, lastAttemptAt: null, items: [], archive: [], sourceStatus: [] };
    this.pending = null;
  }

  async init() {
    try {
      const saved = JSON.parse(await fs.readFile(this.file, 'utf8'));
      const valid = item => item && typeof item.id === 'string' && typeof item.title === 'string' &&
        safeArticleUrl(item.articleUrl) && Number.isFinite(Date.parse(item.publishedAt)) &&
        typeof item.excerpt === 'string' && item.excerpt.length <= 221 && !('text' in item);
      if (saved.version === 1) this.state = {
        ...this.state, ...saved,
        items: (saved.items || []).filter(valid).slice(0, 3),
        archive: (saved.archive || []).filter(valid).slice(0, 90)
      };
    } catch (error) {
      if (error.code !== 'ENOENT') console.warn('阅读缓存无法读取，将重新获取。');
    }
  }

  due() {
    if (!this.state.lastAttemptAt) return true;
    const attempted = new Date(this.state.lastAttemptAt);
    return !Number.isFinite(attempted.getTime()) || dayKey(attempted) !== dayKey(this.now()) ||
      this.now().getTime() - attempted.getTime() >= this.retryMs;
  }

  snapshot() {
    const date = dayKey(this.now());
    const current = this.state.date === date;
    const count = this.state.items.length;
    const sourceFailed = this.state.sourceStatus.length > 0 && this.state.sourceStatus.every(source => !source.ok);
    let status = count === 0 ? 'unavailable' : !current || sourceFailed ? 'stale' : count >= 2 ? 'ready' : 'partial';
    return {
      date, batchDate: this.state.date || null, timeZone: TIME_ZONE,
      updatedAt: this.state.updatedAt, lastAttemptAt: this.state.lastAttemptAt,
      target: 3, refreshing: Boolean(this.pending), status, items: this.state.items,
      newCount: current ? this.state.items.filter(item => item.firstSelectedOn === date).length : 0,
      sourceStatus: this.state.sourceStatus,
      archive: this.state.archive.filter(item => !this.state.items.some(currentItem => currentItem.id === item.id)).slice(0, 30)
    };
  }

  refresh() {
    if (this.pending) return this.pending;
    this.pending = this.collect().finally(() => { this.pending = null; });
    return this.pending;
  }

  async collect() {
    const now = this.now();
    const date = dayKey(now);
    const previous = this.state;
    const outcomes = await Promise.allSettled(this.searches.map(search => fetchSearch(search, this.fetchImpl)));
    const received = [];
    const sourceStatus = outcomes.map((outcome, index) => {
      const source = this.searches[index].name || 'China Daily';
      if (outcome.status === 'fulfilled') {
        received.push(...outcome.value);
        return { source, ok: outcome.value.length > 0, count: outcome.value.length, error: outcome.value.length ? '' : '未发现有效文章' };
      }
      return { source, ok: false, count: 0, error: outcome.reason?.name === 'TimeoutError' ? '连接超时' : '暂时无法读取来源' };
    });
    const recent = item => {
      const time = Date.parse(item.publishedAt);
      return Number.isFinite(time) && time <= now.getTime() + 3600000 && time >= now.getTime() - 30 * 86400000;
    };
    const prior = [...previous.items, ...previous.archive];
    const priorById = new Map(prior.map(item => [item.id, item]));
    const unique = new Map();
    for (const item of [...prior, ...received]) {
      if (!recent(item) || !safeArticleUrl(item.articleUrl)) continue;
      const old = priorById.get(item.id);
      unique.set(item.id, { ...item, firstImportedOn: old?.firstImportedOn || date, firstSelectedOn: old?.firstSelectedOn || null });
    }
    const all = [...unique.values()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    let selected = previous.date === date ? previous.items.filter(recent) : [];
    const add = item => { if (!selected.some(current => current.id === item.id) && selected.length < 3) selected.push({ ...item, firstSelectedOn: item.firstSelectedOn || date }); };
    const unseen = all.filter(item => !item.firstSelectedOn);
    // Prefer recent articles across different themes, then fill any remaining slots.
    for (const item of unseen) if (!selected.some(current => current.topic === item.topic)) add(item);
    for (const item of unseen) add(item);
    for (const item of all) add(item);
    selected = selected.slice(0, 3);
    const hadResponse = received.some(recent);
    const archive = [...all, ...selected].reduce((list, item) => {
      const existing = list.find(current => current.id === item.id);
      if (existing) Object.assign(existing, item); else list.push(item);
      return list;
    }, []).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 90);
    const next = {
      version: 1,
      date: hadResponse ? date : previous.date,
      updatedAt: hadResponse ? now.toISOString() : previous.updatedAt,
      lastAttemptAt: now.toISOString(),
      items: hadResponse ? selected : previous.items,
      archive,
      sourceStatus
    };
    await fs.mkdir(path.dirname(this.file), { recursive: true });
    const temporary = `${this.file}.tmp`;
    await fs.writeFile(temporary, JSON.stringify(next, null, 2), 'utf8');
    await fs.rename(temporary, this.file);
    this.state = next;
    return this.snapshot();
  }
}

module.exports = { SEARCHES, SEARCH_ENDPOINT, TIME_ZONE, dayKey, safeHttps, safeArticleUrl, cleanText, fetchSearch, ReadingService };
