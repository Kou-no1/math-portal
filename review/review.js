(()=>{"use strict";const M=globalThis.MathMixedReview,W=globalThis.MathWorksheet;if(!M||!W)return;const $=id=>document.getElementById(id);let grade=Number(new URLSearchParams(location.search).get("grade"));if(!Number.isInteger(grade)||grade<1||grade>6)grade=1;
const requested=new URLSearchParams(location.search).get("topic");let only=W.topics.some(t=>t.grade===grade&&t.id===requested)?requested:null;
let level="basic",count=10,queue=[],sourceQueue=[],pos=0,firstAnswers={},answered=false,reviewing=false;
const E=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
function button(text,fn){const b=E("button",text);b.type="button";b.addEventListener("click",fn);return b}
function link(text,url,cls="secondary"){const a=E("a",text,cls);a.href=url;return a}
function focus(id){$(id).focus({preventScroll:true});$(id).scrollIntoView({block:"nearest"})}
function show(name){for(const id of ["setup","quiz","result"])$(id).hidden=id!==name}
function controls(){
 const root=$("grade-buttons");root.replaceChildren();for(let g=1;g<=6;g++){const b=button(g+"年生",()=>{grade=g;only=null;controls();root.querySelector('[data-review-grade="'+g+'"]').focus()});b.dataset.reviewGrade=g;b.setAttribute("aria-pressed",String(grade===g));root.append(b)}
 $("all-topics").setAttribute("aria-pressed",String(only===null));
 $("review-topics").replaceChildren(...W.topics.filter(t=>t.grade===grade).map(t=>{const a=button("",()=>{only=t.id;controls();$("review-topics").querySelector('[data-topic-id="'+t.id+'"]').focus()});a.className="review-topic";a.dataset.topicId=t.id;a.setAttribute("aria-pressed",String(only===t.id));a.append(E("span",t.preview,"topic-preview"),E("strong",t.title));return a}));
 $("all-topics").addEventListener("click",()=>{only=null;controls()});
for(const b of document.querySelectorAll("[data-level]"))b.setAttribute("aria-pressed",String(b.dataset.level===level));
 const allowed=M.availableCounts(grade,level,only);if(!allowed.includes(count))count=allowed[0]||10;
 for(const b of document.querySelectorAll("[data-count]")){b.disabled=!allowed.includes(Number(b.dataset.count));b.setAttribute("aria-pressed",String(Number(b.dataset.count)===count))}
 $("count-note").textContent=allowed.includes(20)?"":"この分野・難易度では、重複しない10問を練習できます。";$("start").disabled=!allowed.length;
}
function seed(){const s=new Uint32Array(1);if(globalThis.crypto?.getRandomValues)crypto.getRandomValues(s);else s[0]=Date.now()>>>0;return s[0]||1}
function launch(q,isReview){queue=q;pos=0;firstAnswers={};reviewing=isReview;show("quiz");renderQuestion();focus("quiz-heading")}
function start(){sourceQueue=M.generate(grade,level,count,seed(),only);launch(sourceQueue,false)}
function renderQuestion(){
 const q=queue[pos];answered=false;$("quiz-mode").textContent=grade+"年生・"+(reviewing?"まちがい直し":{intro:"入門",basic:"基本",challenge:"チャレンジ"}[level]);$("counter").textContent=(pos+1)+" / "+queue.length+" 問";$("quiz-progress").max=queue.length;$("quiz-progress").value=pos;$("quiz-heading").textContent=q.title;$("prompt").textContent=q.prompt;
 $("hint-box").textContent=q.hint;$("hint-box").hidden=level!=="intro";$("hint-toggle").hidden=level==="intro";$("hint-toggle").textContent="ヒントを見る";$("feedback").hidden=true;$("next").hidden=true;$("reveal").hidden=true;
 const root=$("options");root.replaceChildren();for(const val of q.options){const b=button(val,()=>answer(val));b.dataset.answer=val;root.append(b)}
}
function answer(value){if(answered)return;const q=queue[pos];if(!Object.hasOwn(firstAnswers,q.id))firstAnswers[q.id]=value===q.answer;if(value!==q.answer){$("feedback").textContent="もう一度考えてみよう。"+q.hint;$("feedback").hidden=false;$("reveal").hidden=false;return}finish(false)}
function finish(reveal){if(answered)return;const q=queue[pos];if(!Object.hasOwn(firstAnswers,q.id))firstAnswers[q.id]=false;answered=true;$("feedback").textContent=(reveal?"答え：":"正解！ ")+q.answer+"。"+q.explanation;$("feedback").hidden=false;$("next").hidden=false;$("reveal").hidden=true;$("hint-toggle").hidden=true;$("quiz-progress").value=pos+1;for(const b of $("options").children)b.disabled=true;focus("next")}
function result(){
 show("result");const r=M.report(queue,firstAnswers);$("score").textContent=r.first+" / "+r.total+" 問（最初の答えで正解）";$("grade-back").href="../#grade-"+grade;
 const topics=$("topic-report");topics.replaceChildren();
 for(const t of r.topics){const card=E("article",undefined,"report-card");card.append(E("strong",t.title),E("p",t.first+" / "+t.total+" 問"),link("関連教材で復習",t.related),link("この分野を集中練習","./?grade="+grade+"&topic="+encodeURIComponent(t.topic)),link("この分野のプリント","../print/?grade="+grade+"&topic="+encodeURIComponent(t.topic)));topics.append(card)}
 const missed=queue.filter(q=>r.missed.includes(q.id));$("missed-panel").hidden=!missed.length;const list=$("missed-list");list.replaceChildren();for(const q of missed){const card=E("article",undefined,"report-card");card.append(E("strong",q.prompt),E("p",q.explanation));list.append(card)}
 $("retry-missed").onclick=()=>launch(missed,true);focus("result-heading");
}
for(const b of document.querySelectorAll("[data-level]"))b.addEventListener("click",()=>{level=b.dataset.level;controls()});
for(const b of document.querySelectorAll("[data-count]"))b.addEventListener("click",()=>{count=Number(b.dataset.count);controls()});
$("start").addEventListener("click",start);$("new-set").addEventListener("click",start);$("back-setup").addEventListener("click",()=>{show("setup");$("start").focus()});$("quit").addEventListener("click",()=>{show("setup");$("start").focus()});$("hint-toggle").addEventListener("click",()=>{$("hint-box").hidden=!$("hint-box").hidden;$("hint-toggle").textContent=$("hint-box").hidden?"ヒントを見る":"ヒントを閉じる"});$("reveal").addEventListener("click",()=>finish(true));$("next").addEventListener("click",()=>{if(!answered)return;if(++pos===queue.length)result();else{renderQuestion();focus("quiz-heading")}});controls();show("setup");
})();