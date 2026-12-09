(() => {
"use strict";
const M=globalThis.MathWorksheet;if(!M)return;
const $=id=>document.getElementById(id),q=new URLSearchParams(location.search);
const g=Number(q.get("grade"));let grade=Number.isInteger(g)&&g>=1&&g<=6?g:1,topic=(M.topics.find(t=>t.grade===grade&&t.id===q.get("topic"))||M.topics.find(t=>t.grade===grade)).id,count=10,seed=1,rendered=null;
function node(tag,text,cls){const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x}
function button(text,pressed,fn,cls=""){const b=node("button",text,cls);b.type="button";b.setAttribute("aria-pressed",String(pressed));b.addEventListener("click",fn);return b}
function invalidate(){rendered=null;$("worksheet-preview").hidden=true;$("worksheet-pages").replaceChildren();$("print-status").textContent="内容をえらんで、プリントをつくろう。"}
function choices(){
 $("print-grades").replaceChildren(...Array.from({length:6},(_,i)=>button((i+1)+"年生",grade===i+1,()=>{if(grade!==i+1){grade=i+1;topic=M.topics.find(t=>t.grade===grade).id;invalidate();choices();$("print-grades").children[i].focus()}})));
 $("print-topics").replaceChildren(...M.topics.filter(t=>t.grade===grade).map(t=>{const b=button("",topic===t.id,()=>{if(topic!==t.id){topic=t.id;invalidate();choices();$("print-topics").querySelector('[aria-pressed="true"]').focus()}},"print-topic");b.dataset.printTopic=t.id;b.append(node("span",t.preview,"topic-preview"),node("strong",t.title),node("span",t.description,"micro"));return b}));
 const practice=document.getElementById("practice-topic");if(practice)practice.href="../review/?grade="+grade+"&topic="+encodeURIComponent(topic);
 for(const b of document.querySelectorAll("[data-count]"))b.setAttribute("aria-pressed",String(Number(b.dataset.count)===count));
}
function randomSeed(){const v=new Uint32Array(1);if(globalThis.crypto?.getRandomValues)crypto.getRandomValues(v);else v[0]=(Date.now()>>>0);return v[0]||1}
function sheet(rows,isAnswer,page,pages,title){
 const box=node("article",undefined,"worksheet-page"+(isAnswer?" answer-page":""));
 const meta=node("div",grade+"年生・"+(isAnswer?"解答・解説":"問題")+" "+page+"/"+pages,"sheet-meta");
 const h=node("h3",title+(isAnswer?"　解答・解説":""),"sheet-title");
 const details=node("p","セット番号 "+seed+"　｜　全"+count+"問","sheet-code");
 box.append(meta,h,details);
 if(!isAnswer)box.append(node("p","なまえ：____________________　　日づけ：____________","name-line"));
 if(topic==="area"&&!isAnswer)box.append(node("p","長方形の面積をcm²で求めましょう。","sheet-instruction"));
 if(topic==="volume"&&!isAnswer)box.append(node("p","直方体の体積をcm³で求めましょう。","sheet-instruction"));
 if(["proportion","inverse"].includes(topic)&&!isAnswer)box.append(node("p","xの値を式に当てはめて、yの値を求めましょう。","sheet-instruction"));
 if(topic==="division"&&!isAnswer)box.append(node("p","商とあまりを書きましょう。","sheet-instruction"));
 if(topic.startsWith("fraction")&&!isAnswer)box.append(node("p","約分して答えましょう。仮分数・整数で答えてもよいです。","sheet-instruction"));
 const list=node("ol",undefined,"question-list");list.start=(page-1)*10+1;
 for(const item of rows){const li=node("li",undefined,"question");li.append(node("span",item.prompt,"question-prompt"));if(isAnswer){li.append(node("strong",item.answer,"answer-value"),node("span",item.explanation,"answer-explanation"))}else li.append(node("span","", "answer-line"));list.append(li)}
 box.append(list,node("p","算数アタック！ オリジナル問題","sheet-footer"));return box;
}
function show(seedValue){
 try{seed=M.normalizeSeed(seedValue)}catch{$("print-status").textContent="1〜4294967295の整数を入力してね。";return}
 const t=M.topics.find(x=>x.id===topic),items=M.generate(topic,count,seed),n=count/10,root=$("worksheet-pages");root.replaceChildren();
 for(let p=0;p<n;p++)root.append(sheet(items.slice(p*10,p*10+10),false,p+1,n,t.title));
 for(let p=0;p<n;p++)root.append(sheet(items.slice(p*10,p*10+10),true,p+1,n,t.title));
 rendered={topic,count,seed};$("worksheet-seed").value=String(seed);$("worksheet-preview").hidden=false;updateAnswerVisibility();
 $("print-status").textContent=count+"問のプリントをつくりました。";$("preview-heading").focus({preventScroll:true});$("preview-heading").scrollIntoView({block:"start"});
}
function updateAnswerVisibility(){for(const el of document.querySelectorAll(".answer-page"))el.hidden=!$("include-answers").checked}
for(const b of document.querySelectorAll("[data-count]"))b.addEventListener("click",()=>{const n=Number(b.dataset.count);if(n!==count){count=n;invalidate();choices()}});
$("generate").addEventListener("click",()=>show(randomSeed()));
$("restore").addEventListener("click",()=>{const raw=$("worksheet-seed").value.normalize("NFKC").trim();show(/^\d{1,10}$/.test(raw)?Number(raw):NaN)});
$("include-answers").addEventListener("change",updateAnswerVisibility);
$("print-now").addEventListener("click",()=>{if(rendered)window.print()});
choices();invalidate();
})();