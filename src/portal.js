(() => {
"use strict";
const M=globalThis.MathPortalModel;
if(!M)return;
const $=id=>document.getElementById(id);
const cards=[...document.querySelectorAll("[data-lesson-id]")];
const sections=[...document.querySelectorAll("[data-grade-section]")];
const byId=new Map(cards.map(a=>[a.dataset.lessonId,a]));
const validIds=[...byId.keys()];
const topicNames=new Map([["calc","数・計算"],["shape","図形"],["measure","長さ・時間・かさ"],["area","面積・体積"],["ratio","変わり方・割合"],["data","グラフ・考える力"]]);
const panels=[...document.querySelectorAll("[data-path-panel]")],pathIds=panels.map(p=>p.dataset.pathPanel);
const pathSteps=new Map(panels.map(p=>[p.dataset.pathPanel,[...p.querySelectorAll("[data-review-id]")].map(x=>x.dataset.reviewId)]));
const recentKey="math-portal:v1:recent",marksKey="math-portal:v1:review-marks";
const gradeKey="math-portal:v1:selected-grade";
let preferredGrade=null;
try{preferredGrade=M.parseGrade(localStorage.getItem(gradeKey))}catch{}
function showPreferredGrade(){
 const box=$("saved-grade-view"),link=$("saved-grade-link");
 box.hidden=preferredGrade===null;
 if(preferredGrade!==null){link.href="#grade-"+preferredGrade;link.textContent="前に選んだ"+preferredGrade+"年生の学習へ"}
 for(const el of document.querySelectorAll("[data-remember-grade]")){
  const selected=Number(el.dataset.rememberGrade)===preferredGrade;el.textContent=selected?"この学年を記憶しています":"この学年をおぼえる";el.setAttribute("aria-pressed",String(selected));
 }
}
function rememberGrade(value){
 const g=Number(value);if(!Number.isInteger(g)||g<1||g>6)return;
 preferredGrade=g;try{localStorage.setItem(gradeKey,JSON.stringify({schemaVersion:1,grade:g}))}catch{}
 showPreferredGrade();
}
function updateGradeGuides(){
 const checked=new Set(marks);
 for(const section of document.querySelectorAll("[data-grade-guide]")){
  const links=[...section.querySelectorAll("[data-guide-lesson]")],ordered=links.map(a=>a.dataset.guideLesson),next=M.recommendation(ordered,marks);
  for(const link of links){const yes=checked.has(link.dataset.guideLesson);link.querySelector("[data-guide-mark]").textContent=yes?"確認した ✓":"これから";link.classList.toggle("is-confirmed",yes)}
  const target=byId.get(next),primary=section.querySelector("[data-guide-primary]");
  if(target){primary.href=target.href;primary.dataset.openLesson=next;primary.querySelector("[data-guide-primary-label]").textContent=(ordered.every(id=>checked.has(id))?"もう一度：":"おすすめ：")+target.querySelector("strong").textContent+"を開く"}
 }
}
const norm=s=>String(s).normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).trim();
function readRecent(){try{const r=JSON.parse(localStorage.getItem(recentKey)||"null");return r?.schemaVersion===1&&typeof r.id==="string"?byId.get(r.id):undefined}catch{return undefined}}
function remember(id){if(!byId.has(id))return;try{localStorage.setItem(recentKey,JSON.stringify({schemaVersion:1,id}))}catch{}}
function showRecent(){const a=readRecent();$("recent-view").hidden=!a;if(a){$("recent-link").href=a.href;$("recent-link").textContent=a.dataset.grade+"年生："+a.querySelector("strong").textContent;$("recent-link").dataset.id=a.dataset.lessonId}}
let marks=[],storageWarning=false;
try{marks=M.parseMarks(localStorage.getItem(marksKey),validIds)}catch{storageWarning=true}
function persist(){
 try{localStorage.setItem(marksKey,JSON.stringify({schemaVersion:1,ids:marks}));storageWarning=false}
 catch{storageWarning=true}
}
function refreshMarks(){
 const checked=new Set(marks);
 for(const input of document.querySelectorAll("[data-review-id]")){
  input.checked=checked.has(input.dataset.reviewId);
  input.closest(".path-step").classList.toggle("is-checked",input.checked);
 }
 for(const panel of panels){
  const id=panel.dataset.pathPanel,steps=pathSteps.get(id),count=steps.filter(x=>checked.has(x)).length;
  panel.querySelector("[data-path-progress]").textContent="自分で確認した単元："+count+" / "+steps.length;
  panel.querySelector("[data-path-meter]").value=count;
  const next=panel.querySelector("[data-next-step]"),nextId=steps.find(x=>!checked.has(x));
  const target=byId.get(nextId||steps[0]);
  next.href=target.href;next.dataset.openLesson=target.dataset.lessonId;
  next.textContent=nextId?(count?"次に確認する単元を開く":"はじめの単元を開く"):"もう一度はじめの単元を開く";
 }
 for(const countEl of document.querySelectorAll("[data-path-count]")){
  const steps=pathSteps.get(countEl.dataset.pathCount),n=steps.filter(x=>checked.has(x)).length;
  countEl.textContent=steps.length+"単元"+(n?"・確認 "+n+"/"+steps.length:"");
 }
 updateGradeGuides();
 $("review-storage-status").hidden=!storageWarning;
 $("review-storage-status").textContent=storageWarning?"この端末では記録を保存できないため、画面を閉じると確認マークが消えることがあります。":"";
}
document.addEventListener("click",e=>{const link=e.target.closest?.("a[data-lesson-id],a[data-open-lesson]");if(link)remember(link.dataset.lessonId||link.dataset.openLesson)});
document.addEventListener("change",e=>{const input=e.target;if(!input.matches?.("input[data-review-id]"))return;marks=M.updateMarks(marks,input.dataset.reviewId,input.checked,validIds);persist();refreshMarks()});
document.querySelectorAll(".grade-choice").forEach(a=>a.addEventListener("click",()=>rememberGrade(a.getAttribute("href").slice(7))));
 document.querySelectorAll("[data-remember-grade]").forEach(b=>b.addEventListener("click",()=>rememberGrade(b.dataset.rememberGrade)));
 $("forget-grade").addEventListener("click",()=>{preferredGrade=null;try{localStorage.removeItem(gradeKey)}catch{}showPreferredGrade();moveFocus($("grades-heading"))});
 $("recent-link").addEventListener("click",()=>remember($("recent-link").dataset.id));
$("forget-recent").addEventListener("click",()=>{try{localStorage.removeItem(recentKey)}catch{}showRecent();$("home-heading").setAttribute("tabindex","-1");$("home-heading").focus()});
$("clear-reviews").addEventListener("click",()=>{if(!window.confirm("このブラウザーのすべての確認マークを消しますか？"))return;marks=[];persist();refreshMarks();$("clear-status").textContent=storageWarning?"画面上のマークは消しましたが、保存できませんでした。":"すべての確認マークを消しました。"});
function moveFocus(el){el.setAttribute("tabindex","-1");el.focus({preventScroll:true});window.scrollTo(0,0)}
function route(focus=false){
 const {type,value}=M.parseRoute(location.hash,pathIds,[...topicNames.keys()]);
 const isHome=type==="home",isResults=["grade","topic","search"].includes(type);
 $("home-view").hidden=!isHome;$("results-view").hidden=!isResults;$("map-view").hidden=type!=="map";$("path-view").hidden=type!=="path";
 for(const panel of panels)panel.hidden=!(type==="path"&&panel.dataset.pathPanel===value);
 $("grade-guide-root").hidden=type!=="grade";for(const g of document.querySelectorAll("[data-grade-guide]"))g.hidden=type!=="grade"||g.dataset.gradeGuide!==value;
 showPreferredGrade();
 refreshMarks();
 if(isHome){showRecent();if(value){const section=$(value),heading=section?.querySelector("h2");if(focus&&heading){heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true})}section?.scrollIntoView({block:"start"})}else if(focus)moveFocus($("home-heading"));return}
 if(type==="map"){if(focus)moveFocus($("map-heading"));return}
 if(type==="path"){
  const panel=panels.find(p=>p.dataset.pathPanel===value);const share=new URL(location.href);share.search="";share.hash="path-"+value;$("share-url").value=share.href;$("copy-status").textContent="";
  if(focus)moveFocus(panel.querySelector("h2"));return;
 }
 let count=0;const tokens=norm(value).split(/\s+/).filter(Boolean);
 for(const a of cards){const match=type==="grade"?a.dataset.grade===value:type==="topic"?a.dataset.topic===value:tokens.every(t=>norm(a.dataset.search).includes(t));a.hidden=!match;if(match)count++}
 for(const s of sections)s.hidden=![...s.querySelectorAll("[data-lesson-id]")].some(a=>!a.hidden);
 $("results-heading").textContent=type==="grade"?value+"年生の算数":type==="topic"?topicNames.get(value):"「"+value+"」の検索結果";
 let extra=0;const extras=[...document.querySelectorAll("[data-supplement-result]")];
 for(const a of extras){const match=type==="grade"?a.dataset.supplementGrade===value:type==="topic"?a.dataset.supplementTopic===value:tokens.every(t=>norm(a.dataset.supplementSearch).includes(t));a.hidden=type==="grade"||!match;if(match)extra++}
 $("supplement-results").hidden=type==="grade"||extra===0;
 $("results-summary").textContent=extra?"既存 "+count+"単元 ＋ 新しい補助教材 "+extra+"種類が見つかったよ。":count+"単元が見つかったよ。";
 $("empty").hidden=count+extra!==0;
 if(type==="search")$("search-input").value=value;
 if(focus)moveFocus($("results-heading"));
}
$("copy-url").addEventListener("click",async()=>{
 const input=$("share-url"),status=$("copy-status");
 try{if(!navigator.clipboard?.writeText)throw Error("clipboard unavailable");await navigator.clipboard.writeText(input.value);status.textContent="コースのURLをコピーしました。"}
 catch{input.focus();input.select();status.textContent="URLを選択しました。コピー操作で共有できます。"}
});
$("search-form").addEventListener("submit",e=>{e.preventDefault();const q=$("search-input").value.trim();const next=q?"#search="+encodeURIComponent(q):"#home";if(location.hash===next)route(true);else location.hash=next});
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus();$("main").scrollIntoView({block:"start"})});
document.querySelectorAll("a[data-purpose]").forEach(a=>a.addEventListener("click",e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const hash=a.getAttribute("href");if(location.hash===hash){e.preventDefault();route(true)}}));
window.addEventListener("hashchange",()=>route(true));
window.addEventListener("pageshow",()=>{if(!storageWarning){try{marks=M.parseMarks(localStorage.getItem(marksKey),validIds)}catch{storageWarning=true}}route()});
window.addEventListener("storage",e=>{if(e.key===gradeKey||e.key===null){try{preferredGrade=M.parseGrade(localStorage.getItem(gradeKey))}catch{}showPreferredGrade()}if(e.key===marksKey||e.key===null){try{marks=M.parseMarks(localStorage.getItem(marksKey),validIds);storageWarning=false}catch{storageWarning=true}refreshMarks()}});
route();
})();