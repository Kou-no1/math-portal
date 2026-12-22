"use strict";
// Scoped, explicitly enabled offline cache for this app only.
const VERSION="3z-20261212-experiment-hub1";
const ROOT=new URL(self.registration.scope),PREFIX="math-portal-offline:"+ROOT.href+":",CACHE=PREFIX+VERSION;
const ASSETS=[
  "guide/index.html",
  "guide/experiments.html",
  "guide/experiments.css",
  "guide/guide.css",
  "guide/geometry-lessons.html",
  "guide/geometry-lessons-model.js",
  "guide/geometry-lessons.js",
  "guide/geometry-lessons.css",
  "guide/geometry-demo.html",
  "guide/geometry-demo-model.js",
  "guide/geometry-demo.js",
  "guide/geometry-demo.css",
  "guide/geometry-experiment.html",
  "guide/geometry-experiment-model.js",
  "guide/geometry-experiment.js",
  "guide/geometry-experiment.css",
  "guide/area-experiment.html",
  "guide/area-experiment-model.js",
  "guide/area-experiment.js",
  "guide/area-experiment.css",
  "guide/volume-experiment.html",
  "guide/volume-experiment-model.js",
  "guide/volume-experiment.js",
  "guide/volume-experiment.css",
  "guide/water-experiment.html",
  "guide/water-experiment-model.js",
  "guide/water-experiment.js",
  "guide/water-experiment.css",
  "guide/net-experiment.html",
  "guide/net-experiment-model.js",
  "guide/net-experiment.js",
  "guide/net-experiment.css",
  "guide/cut-experiment.html",
  "guide/cut-experiment-model.js",
  "guide/cut-experiment.js",
  "guide/cut-experiment.css",
  "guide/fraction-experiment.html",
  "guide/fraction-experiment-model.js",
  "guide/fraction-experiment.js",
  "guide/fraction-experiment.css",
  "guide/ratio-experiment.html",
  "guide/ratio-experiment-model.js",
  "guide/ratio-experiment.js",
  "guide/ratio-experiment.css",
  "guide/speed-experiment.html",
  "guide/speed-experiment-model.js",
  "guide/speed-experiment.js",
  "guide/speed-experiment.css",
  "guide/tutorials.html",
  "guide/tutorials.css",
  "ability/index.html",
  "ability/model.js",
  "ability/ability.js",
  "ability/ability.css",
  "ability/number-lab.html",
  "ability/number-model.js",
  "ability/number-lab.js",
  "ability/number-lab.css",
  "ability/mirror-lab.html",
  "ability/mirror-model.js",
  "ability/mirror-lab.js",
  "ability/mirror-lab.css",
  "ability/shape-paths.html",
  "ability/shape-paths-model.js",
  "ability/shape-paths.js",
  "ability/shape-path-return.js",
  "ability/shape-paths.css",
  "ability/shape-start.html",
  "ability/shape-start-model.js",
  "ability/shape-start.js",
  "ability/shape-start.css",
  "ability/direction-lab.html",
  "ability/direction-lab-model.js",
  "ability/direction-lab.js",
  "ability/direction-lab.css",
  "ability/robot-route.html",
  "ability/robot-route-model.js",
  "ability/robot-route.js",
  "ability/robot-route.css",
  "ability/robot-route-plus.html",
  "ability/robot-route-plus-model.js",
  "ability/robot-route-plus.js",
  "ability/robot-route-plus.css",
  "ability/robot-maze.html",
  "ability/robot-maze-model.js",
  "ability/robot-maze.js",
  "ability/robot-maze.css",
  "ability/shape-workshop.html",
  "ability/shape-workshop-model.js",
  "ability/shape-workshop.js",
  "ability/shape-workshop.css",
  "ability/shape-puzzle.html",
  "ability/shape-puzzle-model.js",
  "ability/shape-puzzle.js",
  "ability/shape-puzzle.css",
  "ability/tangram-studio.html",
  "ability/tangram-studio-model.js",
  "ability/tangram-studio.js",
  "ability/tangram-studio.css",
  "admissions/index.html",
  "admissions/model.js",
  "admissions/admissions.js",
  "admissions/admissions.css",
  "admissions/diagram-model.js",
  "admissions/diagram-ui.js",
  "admissions/solution-model.js",
  "admissions/solution-ui.js",
  "admissions/answers.html",
  "admissions/answers.js",
  "admissions/challenge.html",
  "admissions/challenge.js",
  "admissions/challenge-model.js",
  "admissions/challenge.css",
  "admissions/compound-book.html",
  "admissions/compound-book.js",
  "admissions/compound-book.css",
  "admissions/learning-pack.html",
  "admissions/learning-pack-model.js",
  "admissions/learning-pack.js",
  "admissions/learning-pack.css",
  "admissions/paper.html",
  "admissions/paper.js",
  "admissions/paper-qr.js",
  "admissions/pack-visual-model.js",
  "admissions/pack-visual-ui.js",
  "admissions/transfer.html",
  "admissions/transfer.js",
  "admissions/transfer-model.js",
  "admissions/transfer.css",
  "admissions/strategy.html",
  "admissions/strategy-model.js",
  "admissions/strategy.js",
  "admissions/strategy.css",
  "admissions/geometry-builder.html",
  "admissions/geometry-builder-model.js",
  "admissions/geometry-builder.js",
  "admissions/geometry-builder.css",
  "admissions/solid-thinking.html",
  "admissions/solid-thinking-model.js",
  "admissions/solid-thinking.js",
  "admissions/solid-thinking.css",
  "admissions/spatial-advanced.html",
  "admissions/spatial-advanced-model.js",
  "admissions/spatial-advanced.js",
  "admissions/spatial-advanced.css",
  "admissions/geometry-route.html",
  "admissions/geometry-route-model.js",
  "admissions/geometry-route.js",
  "admissions/geometry-route.css",
  "admissions/number-route.html",
  "admissions/number-route-model.js",
  "admissions/number-route.js",
  "admissions/number-route.css",
  "admissions/reasoning.html",
  "admissions/reasoning-model.js",
  "admissions/reasoning.js",
  "admissions/reasoning.css",
  "admissions/geometry-check.html",
  "admissions/geometry-check-model.js",
  "admissions/geometry-check.js",
  "admissions/geometry-check.css",
  "admissions/progress-model.js",
  "admissions/record-ui.js",
  "admissions/plan.html",
  "admissions/plan.js",
  "admissions/plan.css",
  "admissions/mock-model.js",
  "admissions/mock.html",
  "admissions/mock.js",
  "admissions/mock.css",
  "admissions/mock-book.html",
  "admissions/mock-book.js",
  "admissions/focus-model.js",
  "admissions/report.html",
  "admissions/report.js",
  "admissions/report.css",
  "admissions/science-exam-model.js",
  "admissions/science-exam-ui.js",
  "admissions/science-exam.html",
  "admissions/science-exam.js",
  "admissions/science-exam-book.html",
  "admissions/science-exam-book.js",
  "admissions/science-exam.css",
  "foundation/foundation.css",
  "foundation/foundation.js",
  "foundation/index.html",
  "foundation/model.js",
  "index.html",
  "lab/index.html",
  "lab/lab.css",
  "lab/lab.js",
  "lab/model.js",
  "print/index.html",
  "print/model.js",
  "print/print.css",
  "print/print.js",
  "progress/index.html",
  "progress/progress.css",
  "progress/progress.js",
  "review/index.html",
  "review/model.js",
  "review/review.css",
  "review/review.js",
  "src/learning-model.js",
  "src/portal.css",
  "src/portal.js",
  "src/progress-model.js",
  "story/index.html",
  "story/model.js",
  "story/story.css",
  "story/story.js",
  "manifest.webmanifest",
  "icon.svg",
  "src/offline.js"
];
const URLS=new Set(ASSETS.map(path=>new URL(path,ROOT).href));
const META=new URL(".offline-release-meta",ROOT).href;
function safeScope(url){return url.pathname!=="/"||["localhost","127.0.0.1","[::1]"].includes(url.hostname)}
function shouldClaim(meta){return safeScope(ROOT)&&meta?.initialInstall===true}
function canonical(request){
 if(request.method!=="GET")return null;const u=new URL(request.url);if(u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return null;
 const relative=u.pathname.slice(ROOT.pathname.length);
 if(relative===""||relative.endsWith("/")){
  const target=new URL(relative+"index.html",ROOT);return URLS.has(target.href)?target.href:null;
 }
 if(relative.endsWith(".html")){u.search="";u.hash=""}
 return URLS.has(u.href)?u.href:null;
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
 // Cache the complete release atomically before install succeeds.
 if(!safeScope(ROOT))throw Error("refuse origin-wide installation");
 const initialInstall=self.registration.active===null,cache=await caches.open(CACHE);
 try{
  const results=await Promise.allSettled(ASSETS.map(async path=>{const url=new URL(path,ROOT).href,res=await fetch(new Request(url,{cache:"reload",credentials:"same-origin",redirect:"error"}));if(!res.ok||res.type==="opaque")throw Error("offline asset unavailable: "+path);await cache.put(url,res)}));
  if(results.some(r=>r.status==="rejected"))throw Error("incomplete offline release");
  await cache.put(META,new Response(JSON.stringify({initialInstall}),{headers:{"Content-Type":"application/json"}}));
 }
 catch(error){await caches.delete(CACHE);throw error}
 // No skipWaiting: keep the old release active until its open tabs close.
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
 // Only the first explicitly opted-in registration claims pages in this app scope.
 // Updates still wait for the old controlled tabs to close; never use skipWaiting.
 const meta=await caches.match(META,{cacheName:CACHE});
 if(meta&&shouldClaim(await meta.json()))await self.clients.claim();
})()));
async function cachedAsset(request,key,hit){
 const range=request.headers?.get("range");
 if(!range||!new URL(key).pathname.endsWith(".mp4"))return hit;
 const bytes=await hit.arrayBuffer(),size=bytes.byteLength,m=/^bytes=(\d*)-(\d*)$/.exec(range.trim());
 const fail=()=>new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size,"Accept-Ranges":"bytes"}});
 if(!m||(!m[1]&&!m[2])||!size)return fail();
 let start,end;
 if(!m[1]){const suffix=Number(m[2]);if(!Number.isSafeInteger(suffix)||suffix<=0)return fail();start=Math.max(0,size-suffix);end=size-1}
 else{start=Number(m[1]);end=m[2]?Number(m[2]):size-1;if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||end<start)return fail();end=Math.min(end,size-1)}
 return new Response(bytes.slice(start,end+1),{status:206,headers:{"Content-Type":hit.headers.get("Content-Type")||"video/mp4","Content-Range":"bytes "+start+"-"+end+"/"+size,"Content-Length":String(end-start+1),"Accept-Ranges":"bytes"}})
}
self.addEventListener("fetch",event=>{
 const key=canonical(event.request);if(!key)return;
 event.respondWith((async()=>{const hit=await caches.match(key,{cacheName:CACHE});return hit?cachedAsset(event.request,key,hit):fetch(event.request)})());
});
