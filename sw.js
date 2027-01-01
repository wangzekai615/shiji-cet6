const CACHE='shiji-v9';
const LISTENING_AUDIO=['./audio/study-breaks.wav','./audio/learning-from-mistakes.wav','./audio/quieter-travel.wav','./audio/asking-questions.wav','./audio/sleep-and-memory.wav','./audio/saving-water.wav','./audio/first-draft.wav','./audio/public-libraries.wav','./audio/learning-from-news.wav','./audio/group-projects.wav'];
const ASSETS=['./','./index.html','./styles.css','./app.js','./vocab-data.js','./listening-data.js','./listening-client.js','./reading-client.js','./vocab-sources.html','./manifest.webmanifest','./icon.svg',...LISTENING_AUDIO];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('shiji-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
async function cachedAudioRange(cached,range){
  // Mobile audio players may request a byte range even for a precached file.
  const match=/^bytes=(\d*)-(\d*)$/.exec(range);
  if(!match||(!match[1]&&!match[2]))return cached;
  const audio=await cached.arrayBuffer();
  const size=audio.byteLength;
  const start=match[1]?Number(match[1]):Math.max(size-Number(match[2]),0);
  const end=match[1]&&match[2]?Math.min(Number(match[2]),size-1):size-1;
  if(start>=size||start>end)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${size}`}});
  return new Response(audio.slice(start,end+1),{status:206,headers:{
    'Content-Type':cached.headers.get('Content-Type')||'audio/wav',
    'Accept-Ranges':'bytes',
    'Content-Length':String(end-start+1),
    'Content-Range':`bytes ${start}-${end}/${size}`
  }});
}
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
  event.respondWith(caches.open(CACHE).then(async cache=>{
    const cached=await cache.match(event.request);
    if(!cached)return fetch(event.request);
    const range=event.request.headers.get('Range');
    if(range&&LISTENING_AUDIO.some(path=>new URL(path,self.location).href===event.request.url)){
      return cachedAudioRange(cached,range);
    }
    return cached;
  }));
});
