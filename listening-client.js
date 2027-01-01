(function () {
  const CACHE_KEY = 'shiji-news-v1';
  let state = null;
  let pending = null;
  function https(value) { try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password; } catch { return false; } }
  function validate(data) {
    if (!data || typeof data.date !== 'string' || !Array.isArray(data.items) || !Array.isArray(data.archive)) throw new Error('新闻数据无效');
    const valid = item => item && typeof item.id === 'string' && typeof item.title === 'string' && typeof item.source === 'string' && https(item.audio) && https(item.articleUrl) && Number.isFinite(Date.parse(item.publishedAt));
    return { ...data, items: data.items.filter(valid).slice(0, 5), archive: data.archive.filter(valid).slice(0, 70) };
  }
  try { const saved = localStorage.getItem(CACHE_KEY); if (saved) state = { ...validate(JSON.parse(saved)), cached: true }; } catch { /* Local practice remains available. */ }
  let notice = state?.items.length ? '上次保存的新闻列表；音频需要联网播放。' : '正在准备联网新闻，本地练习也可随时使用。';
  async function load(force = false) {
    if (pending) return pending;
    pending = (async () => {
      if (!/^https?:$/.test(location.protocol)) { notice = '请从应用的联网地址打开以获取新闻；当前可使用本地练习。'; return state; }
      const controller = new AbortController(); const timeout = setTimeout(() => controller.abort(), 18000);
      try {
        const response = await fetch(`./api/listening/today${force ? '?refresh=1' : ''}`, { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error('新闻服务暂不可用');
        state = validate(await response.json());
        if (!state.items.length) notice = '暂未获取到新闻，请先使用本地练习，稍后重试。';
        else if (state.status === 'stale') notice = `暂时无法更新，显示 ${state.batchDate || '上次'} 的新闻列表；音频需联网。`;
        else notice = `已获取 ${state.items.length}/5 篇新闻。按真实发布时间显示，可能含不同小时的新闻简报。`;
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(state)); } catch { /* Storage may be full or unavailable. */ }
        return state;
      } catch {
        notice = state?.items.length ? '新闻更新失败，保留上次列表；音频需联网，也可选择本地练习。' : '暂时连不上新闻服务，已提供本地练习。';
        return state;
      } finally { clearTimeout(timeout); }
    })().finally(() => { pending = null; });
    return pending;
  }
  window.ShijiNews = { load, get state() { return state; }, get notice() { return notice; } };
})();
