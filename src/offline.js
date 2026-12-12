(()=>{"use strict";const $=id=>document.getElementById(id),button=$("offline-prepare"),status=$("offline-status"),reload=$("offline-reload"),update=$("offline-check-update"),remove=$("offline-remove");
 if(!button||!status)return;
 const ROOT=new URL("./",location.href);ROOT.search="";ROOT.hash="";
 const script=new URL("sw.js",ROOT),prefix="math-portal-offline:"+ROOT.href+":";
 const safeScope=ROOT.pathname!=="/"||["localhost","127.0.0.1","[::1]"].includes(ROOT.hostname);
 let busy=false;const watched=new WeakSet(),watchedWorkers=new WeakSet();
 const exact=async()=>{const regs=await navigator.serviceWorker.getRegistrations();return regs.find(r=>r.scope===ROOT.href)||null};
 const ours=r=>r&&[r.active,r.waiting,r.installing].filter(Boolean).every(w=>w.scriptURL===script.href);
 function show(message){status.textContent=message}
 function setBusy(v){busy=v;button.disabled=v;update.disabled=v;remove.disabled=v}
 function controls(r){
  button.hidden=!!r;update.hidden=!r;remove.hidden=!r;reload.hidden=!(r?.active&&!navigator.serviceWorker.controller&&!r.waiting);
  if(r?.waiting)show("新しい版を準備しました。このポータルを開いているタブをすべて閉じ、再度開くと更新されます。学習記録は変更しません。");
  else if(r?.active)show(navigator.serviceWorker.controller?.scriptURL===script.href?"この版のオフライン学習の準備ができています。":"準備ができました。「再読み込みして使う」を押してください。");
  else if(r?.installing)show("オフライン用の教材を準備しています。");
  else show("オンラインで準備すると、新しいオリジナル教材を通信なしで使えます。");
 }
 function watch(r){if(!r||watched.has(r))return;watched.add(r);const observe=w=>{if(!w||watchedWorkers.has(w))return;watchedWorkers.add(w);w.addEventListener("statechange",()=>{if(w.state==="redundant"){show("準備に失敗しました。通信環境を確認し、もう一度お試しください。");refresh()}else controls(r)})};observe(r.installing);r.addEventListener("updatefound",()=>{observe(r.installing);controls(r)})}
 async function refresh(){try{const r=await exact();if(r&&!ours(r)){button.hidden=true;update.hidden=true;remove.hidden=true;show("この場所には別のオフライン機能があります。変更しません。");return}if(!r&&await navigator.serviceWorker.getRegistration(ROOT.href)){button.hidden=true;update.hidden=true;remove.hidden=true;show("親のサイトに別のオフライン機能があります。変更しません。");return}controls(r);watch(r)}catch{show("このブラウザーではオフラインの状態を確認できません。")}}
 if(!("serviceWorker" in navigator)||!globalThis.isSecureContext){button.disabled=true;show("この環境ではオフライン準備に対応していません。通常の学習は利用できます。");return}
 if(!safeScope){button.disabled=true;show("サイト全体への影響を避けるため、このポータル専用の配信パスでのみ準備できます。");return}
 button.addEventListener("click",async()=>{if(busy)return;setBusy(true);show("教材を準備しています。");try{const existing=await exact();if(existing&&!ours(existing))throw Error("another worker");if(!existing&&await navigator.serviceWorker.getRegistration(ROOT.href))throw Error("another parent worker");const r=existing||await navigator.serviceWorker.register(script.href,{scope:ROOT.href,updateViaCache:"none"});watch(r);controls(r)}catch{show("準備できませんでした。通信環境やブラウザー設定を確認してください。")}finally{setBusy(false)}});
 update.addEventListener("click",async()=>{if(busy)return;setBusy(true);try{const r=await exact();if(!ours(r))throw Error();await r.update();controls(r);if(!r.waiting&&!r.installing)show("更新の確認が完了しました。新しい版がある場合は準備が始まります。")}catch{show("更新を確認できませんでした。現在の教材は引き続き利用できます。")}finally{setBusy(false)}});
 reload.addEventListener("click",()=>location.reload());
 remove.addEventListener("click",async()=>{if(busy||!confirm("このポータルのオフライン教材だけを解除しますか？ 学習記録は残ります。"))return;setBusy(true);try{const r=await exact();if(r&&!ours(r))throw Error();if(r)await r.unregister();if("caches" in window){const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith(prefix)).map(k=>caches.delete(k)))}controls(null);show("オフライン準備を解除しました。開いているタブを閉じて再度開くと解除が反映されます。")}catch{show("解除できませんでした。ほかのアプリのデータは変更していません。")}finally{setBusy(false)}});
 navigator.serviceWorker.addEventListener("controllerchange",refresh);window.addEventListener("pageshow",refresh);refresh();
})();