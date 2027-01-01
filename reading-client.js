(function () {
  const CACHE_KEY = 'shiji-reading-v2';
  let state = null; let pending = null;
  let notice = '正在准备 China Daily 阅读推荐。';
  function articleUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password &&
        (url.hostname === 'chinadaily.com.cn' || url.hostname.endsWith('.chinadaily.com.cn')) &&
        /^\/a\/\d{6}\/\d{2}\/[A-Za-z0-9_-]+\.html$/i.test(url.pathname);
    } catch { return false; }
  }
  function valid(data) {
    if (!data || !Array.isArray(data.items) || !Array.isArray(data.archive)) throw new Error('阅读数据无效');
    const item = x => x && typeof x.id === 'string' && typeof x.title === 'string' &&
      articleUrl(x.articleUrl) && typeof x.excerpt === 'string' && x.excerpt.length <= 221 &&
      Number.isFinite(Date.parse(x.publishedAt)) && Number.isFinite(x.wordCount);
    return { ...data, items: data.items.filter(item).slice(0, 3), archive: data.archive.filter(item).slice(0, 30) };
  }
  try {
    const saved = localStorage.getItem(CACHE_KEY);
    if (saved) {
      state = { ...valid(JSON.parse(saved)), cached: true };
      notice = '显示上次保存的推荐，正在检查更新；断网时可选择本地练习。';
    }
  } catch {}
  async function load(force = false) {
    if (pending) return pending;
    pending = (async () => {
      if (!/^https?:$/.test(location.protocol)) {
        notice = '请从应用服务地址打开以获取文章；当前可使用本地阅读练习。'; return state;
      }
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 18000);
      try {
        const response = await fetch(`./api/reading/today${force ? '?refresh=1' : ''}`, { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error('阅读服务暂不可用');
        const incoming = valid(await response.json());
        if (!incoming.items.length && state?.items.length) {
          state = { ...state, cached: true, status: 'stale', sourceStatus: incoming.sourceStatus };
          notice = '暂时没有可用的新推荐，保留上次列表；可选择本地练习。';
        } else {
          state = incoming;
          notice = state.status === 'stale'
            ? `更新暂不可用，保留 ${state.batchDate || '上次'} 的推荐；可选择本地练习。`
            : state.items.length
              ? `本轮 ${state.items.length}/3 篇，其中 ${state.newCount || 0} 篇为首次推荐。按篇幅和句子长度筛选，难度供参考。`
              : '暂未找到符合筛选条件的文章，先练习本地文章。';
        }
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(state)); } catch {}
        return state;
      } catch {
        if (state) state = { ...state, cached: true, status: 'stale' };
        notice = state?.items.length ? '文章更新失败，保留上次列表；断网时请在下方选择本地练习。' : '暂时无法连接阅读服务，已提供本地阅读练习。';
        return state;
      } finally { clearTimeout(timeout); }
    })().finally(() => { pending = null; });
    return pending;
  }
  window.ShijiReading = { load, get state() { return state; }, get notice() { return notice; } };
})();
