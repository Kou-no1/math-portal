(() => {
"use strict";
const $ = id => document.getElementById(id);
const cards = [...document.querySelectorAll("[data-lesson-id]")];
const sections = [...document.querySelectorAll("[data-grade-section]")];
const byId = new Map(cards.map(a => [a.dataset.lessonId,a]));
const topicNames = new Map([["calc","数・計算"],["shape","図形"],["measure","長さ・時間・かさ"],["area","面積・体積"],["ratio","変わり方・割合"],["data","グラフ・考える力"]]);
const key = "math-portal:v1:recent";
const norm = s => String(s).normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).trim();
function readRecent(){try{const r=JSON.parse(localStorage.getItem(key)||"null");return r?.schemaVersion===1&&typeof r.id==="string"?byId.get(r.id):undefined}catch{return undefined}}
function remember(id){if(!byId.has(id))return;try{localStorage.setItem(key,JSON.stringify({schemaVersion:1,id}))}catch{}}
function showRecent(){const a=readRecent();$("recent-view").hidden=!a;if(a){$("recent-link").href=a.href;$("recent-link").textContent=a.dataset.grade+"年生："+a.querySelector("strong").textContent;$("recent-link").dataset.id=a.dataset.lessonId}}
cards.forEach(a=>a.addEventListener("click",()=>remember(a.dataset.lessonId)));
$("recent-link").addEventListener("click",()=>remember($("recent-link").dataset.id));
$("forget-recent").addEventListener("click",()=>{try{localStorage.removeItem(key)}catch{}showRecent();$("home-heading").setAttribute("tabindex","-1");$("home-heading").focus()});
function route(focus=false){
 let h=location.hash.slice(1),type="home",value="";
 if(/^grade-[1-6]$/.test(h)){type="grade";value=h.slice(6)}
 else if(h.startsWith("topic-")&&topicNames.has(h.slice(6))){type="topic";value=h.slice(6)}
 else if(h.startsWith("search=")){try{value=decodeURIComponent(h.slice(7)).slice(0,80).trim();if(value)type="search"}catch{}}
 const isHome=type==="home";
 $("home-view").hidden=!isHome;$("results-view").hidden=isHome;
 if(isHome){showRecent();if(focus){$("home-heading").setAttribute("tabindex","-1");$("home-heading").focus({preventScroll:true});window.scrollTo(0,0)}return}
 let count=0;const tokens=norm(value).split(/\s+/).filter(Boolean);
 for(const a of cards){const match=type==="grade"?a.dataset.grade===value:type==="topic"?a.dataset.topic===value:tokens.every(t=>norm(a.dataset.search).includes(t));a.hidden=!match;if(match)count++}
 for(const s of sections)s.hidden=![...s.querySelectorAll("[data-lesson-id]")].some(a=>!a.hidden);
 $("results-heading").textContent=type==="grade"?value+"年生の算数":type==="topic"?topicNames.get(value):"「"+value+"」の検索結果";
 $("results-summary").textContent=count+"単元が見つかったよ。";
 $("empty").hidden=count!==0;
 if(type==="search")$("search-input").value=value;
 if(focus){$("results-heading").focus({preventScroll:true});window.scrollTo(0,0)}
}
$("search-form").addEventListener("submit",e=>{e.preventDefault();const q=$("search-input").value.trim();const next=q?"#search="+encodeURIComponent(q):"#home";if(location.hash===next)route(true);else location.hash=next});
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus();$("main").scrollIntoView({block:"start"})});
window.addEventListener("hashchange",()=>route(true));
window.addEventListener("pageshow",()=>route());
route();
})();