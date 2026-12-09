(()=>{
"use strict";const M=globalThis.MathFoundation;if(!M)return;
const P=globalThis.MathProgress,unitIds=M.units.map(u=>u.id);
const $=id=>document.getElementById(id);let unit=null,mode="example",index=0,attempts=0,first=0,answered=false,done=false,queue=Array.from({length:10},(_,i)=>i),missed=[],reviewing=false;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=String(text);if(cls)n.className=cls;return n};
const svg=(tag,attrs,text)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=String(text);return n};
function goFocus(n){n.focus({preventScroll:true});n.scrollIntoView({block:"nearest"})}
function unitList(){
 const root=$("unit-list");root.replaceChildren();
 for(const grade of [1,2,3,4,5,6]){const group=el("section"),heading=el("h2",grade+(grade<=2?"ねんせい":"年生")),grid=el("div",undefined,"foundation-unit-grid");
  for(const u of M.units.filter(u=>u.grade===grade)){const a=el("a",undefined,"foundation-unit");a.href="#"+u.id;a.dataset.foundationUnit=u.id;a.append(el("span",u.preview,"foundation-preview"),el("strong",u.title),el("span",u.goal,"micro"));grid.append(a)}
  group.append(heading,grid);root.append(group)}
}
function dots(n,cross=0){const box=el("div",undefined,"dot-grid");for(let i=0;i<n;i++)box.append(el("span",i>=n-cross?"×":"●",i>=n-cross?"dot removed":"dot"));return box}
function strip(n,d){const row=el("div",undefined,"frac-strip");for(let i=0;i<d;i++)row.append(el("span",undefined,i<n?"filled":""));return row}
function draw(q){
 const root=$("diagram"),d=q.diagram;root.replaceChildren();root.setAttribute("aria-label",q.prompt);
 const caption=t=>el("p",t,"diagram-caption");
 switch(d.kind){
 case "capacity":{const row=el("div",undefined,"quantity-cards");for(let i=0;i<d.L;i++)row.append(el("span","1L","quantity-card litre"));for(let i=0;i<d.dL;i++)row.append(el("span","1dL","quantity-card decilitre"));root.append(row,caption("大きいまとまり：1L ／ 小さいまとまり：1dL"));break}
 case "time-gap":{const time=t=>Math.floor(t/60)+"時"+String(t%60).padStart(2,"0")+"分",r=el("div",undefined,"time-gap-diagram");r.append(el("strong",time(d.start)),el("span","── ？分 ──","gap-arrow"),el("strong",time(d.end)));root.append(r,caption("はじめの時こく　→　終わりの時こく"));break}
 case "groups":{const grid=el("div",undefined,"group-arrays");for(let j=0;j<d.groups;j++){const group=el("div",undefined,"dot-bundle");for(let i=0;i<d.each;i++)group.append(el("span","●"));grid.append(group)}root.append(grid,caption(d.each+"こずつ、"+d.groups+"まとまり"));break}
 case "mixed-fraction":{for(const [label,n] of [["はじめの分数",d.a],[d.sub?"ひく分数":"たす分数",d.b]]){root.append(caption(label));const r=el("div",undefined,"fraction-multiple");for(let i=0;i<Math.ceil(n/d.d);i++)r.append(strip(Math.min(d.d,n-i*d.d),d.d));root.append(r)}break}
 case "rounding":{const s=svg("svg",{viewBox:"0 0 330 115",role:"img","aria-label":"数直線。左端"+d.lower+"、右端"+(d.lower+d.step)+"、点"+d.value});const x=38+254*(d.value-d.lower)/d.step;s.append(svg("line",{x1:38,y1:58,x2:292,y2:58,stroke:"#234b7a","stroke-width":3}));for(const [xx,v] of [[38,d.lower],[165,d.lower+d.step/2],[292,d.lower+d.step]]){s.append(svg("line",{x1:xx,y1:50,x2:xx,y2:66,stroke:"#234b7a","stroke-width":2}),svg("text",{x:xx,y:88,"text-anchor":"middle","font-size":12,fill:"#172b42"},v))}s.append(svg("circle",{cx:x,cy:58,r:6,fill:"#a84620"}),svg("text",{x,y:32,"text-anchor":"middle","font-size":15,"font-weight":800,fill:"#a84620"},d.value));root.append(s);break}
 case "quadrilateral":{const s=svg("svg",{viewBox:"0 0 320 182",role:"img","aria-label":d.properties});s.append(svg("polygon",{points:d.points.map(p=>p.join(",")).join(" "),fill:"#dbe9fa",stroke:"#234b7a","stroke-width":3,"stroke-linejoin":"round"}));root.append(s,caption(d.properties));break}
 case "unit-rate":{const r=el("div",undefined,"group-arrays");for(let i=0;i<d.count;i++)r.append(el("span","？円","quantity-card"));root.append(caption("全部で "+d.total+"円"),r,caption(d.count+"個に同じように分ける"));break}
 case "triangle-area":{const scale=Math.min(190/d.b,105/d.h),x=68,y=154,w=d.b*scale,h=d.h*scale,shift=Math.min(w*.35,45),points=d.triangle?[[x,y],[x+w,y],[x+shift,y-h]]:[[x,y],[x+w,y],[x+w+shift,y-h],[x+shift,y-h]],s=svg("svg",{viewBox:"0 0 330 195",role:"img","aria-label":"底辺"+d.b+"cm、高さ"+d.h+"cm"});s.append(svg("polygon",{points:points.map(p=>p.join(",")).join(" "),fill:"#dbe9fa",stroke:"#234b7a","stroke-width":3}),svg("line",{x1:x+shift,y1:y-h,x2:x+shift,y2:y,stroke:"#a84620","stroke-width":2,"stroke-dasharray":"5 3"}),svg("path",{d:"M "+(x+shift)+" "+(y-9)+" h 9 v 9",fill:"none",stroke:"#a84620","stroke-width":1.5}),svg("text",{x:x+w/2,y:y+22,"text-anchor":"middle","font-size":14,fill:"#172b42"},d.b+"cm"),svg("text",{x:x+shift+12,y:y-h/2,"font-size":14,fill:"#a84620","paint-order":"stroke",stroke:"white","stroke-width":3},d.h+"cm"));root.append(s,caption("底辺と垂直な高さを使う"));break}
 case "common-number":{const r=el("div",undefined,"quantity-cards");r.append(el("span",d.a,"quantity-card"),el("span",d.b,"quantity-card"));root.append(r,caption(d.askGcd?"両方を割り切れる数を考える":"両方の倍数になる正の数を考える"));break}
 case "ratio-share":{const r=el("div",undefined,"ratio-pieces");for(let i=0;i<d.a+d.b;i++)r.append(el("span",i<d.a?"A":"B",i<d.a?"part-a":"part-b"));root.append(caption("全体 "+d.total+"こ"),r,caption("同じ大きさの "+(d.a+d.b)+"まとまり"));break}
 case "circle-area":{const s=svg("svg",{viewBox:"0 0 280 190",role:"img","aria-label":"半径"+d.r+"cmの円"});s.append(svg("circle",{cx:140,cy:93,r:72,fill:"#dbe9fa",stroke:"#234b7a","stroke-width":3}),svg("line",{x1:140,y1:93,x2:212,y2:93,stroke:"#a84620","stroke-width":3}),svg("circle",{cx:140,cy:93,r:4,fill:"#172b42"}),svg("text",{x:176,y:82,"text-anchor":"middle","font-size":14,fill:"#172b42"},d.r+"cm"));root.append(s,caption("円周率は3.14とする"));break}
 case "median":{const row=el("div",undefined,"quantity-cards");for(const v of d.data)row.append(el("span",v,"quantity-card"));root.append(row,caption("小さい順に並べたときの真ん中を考える"));break}
 case "dots":for(const g of d.groups){const block=el("div",undefined,"dot-group");if(g.label)block.append(caption(g.label));block.append(dots(g.n,g.cross||0));root.append(block)}break;
 case "order":{const box=el("div",undefined,"order-row");for(let i=1;i<=d.total;i++)box.append(el("span",i===d.pos?"★":"●",i===d.pos?"star":"dot"));root.append(box,caption("ひだり　　　　　　　　　みぎ"));break}
 case "ten":root.append(strip(d.n,10),caption("10この ます"));break;
 case "length":for(const [label,n] of [["A",d.a],["B",d.b]]){const row=el("div",undefined,"length-row");row.append(el("strong",label));for(let i=0;i<n;i++)row.append(el("span",undefined,"length-cell"));root.append(row)}break;
 case "place":{const table=el("table",undefined,"place-table"),r1=el("tr"),r2=el("tr");for(const [i,label] of ["万","千","百","十","一"].entries()){const th=el("th",label);th.scope="col";r1.append(th);r2.append(el("td",d.digits[i]))}table.append(r1,r2);root.append(table);break}
 case "product":{const b=el("div",undefined,"product-diagram");if(d.b>=10){b.append(el("div",d.a+" × "+Math.floor(d.b/10)*10,"product-block"),el("div",d.a+" × "+d.b%10,"product-block"))}else{b.append(el("div",Math.floor(d.a/10)*10+" × "+d.b,"product-block"),el("div",d.a%10+" × "+d.b,"product-block"))}root.append(b);break}
 case "tenths":for(const [label,n] of [["はじめの数",d.a],[d.sub?"ひく数":"たす数",d.b]]){root.append(caption(label));const box=el("div",undefined,"tenths-group");for(let i=0;i<Math.ceil(n/10);i++)box.append(strip(Math.min(10,n-i*10),10));root.append(box)}break;
 case "fraction":root.append(caption(d.a+"/"+d.d),strip(d.a,d.d),caption((d.sub?"ひく数 ":"たす数 ")+d.b+"/"+d.d),strip(d.b,d.d));break;
 case "unknown":{const bar=el("div",undefined,"unknown-bar"),a=el("span",d.sub?d.a:"？"),b=el("span",d.b);a.style.flex=String(d.a);b.style.flex=String(d.b);bar.append(a,b);root.append(caption("全体："+(d.sub?"？":d.v)),bar);break}
 case "abacus":{
 const s=svg("svg",{viewBox:"0 0 300 220",class:"abacus-svg","aria-label":"そろばんの五珠と一珠",role:"img"});const labels=["百","十","一"],digits=String(d.value).padStart(3,"0").split("").map(Number);
 for(let i=0;i<3;i++){const x=65+i*85,digit=digits[i];s.append(svg("line",{x1:x,y1:25,x2:x,y2:193,stroke:"#6b6256","stroke-width":3}));const bead=(y,active)=>s.append(svg("polygon",{points:[[-17,0],[0,-11],[17,0],[0,11]].map(([dx,dy])=>(x+dx)+","+(y+dy)).join(" "),fill:active?"#a84620":"#d5b88b",stroke:"#674829","stroke-width":1.5}));bead(digit>=5?55:26,digit>=5);const ones=digit%5;for(let j=0;j<4;j++)bead(j<ones?87+j*24:109+j*24,j<ones);s.append(svg("text",{x,y:213,"font-size":14,"text-anchor":"middle",fill:"#172b42"},labels[i]))}s.append(svg("rect",{x:18,y:67,width:264,height:7,rx:2,fill:"#5b4636"}));root.append(s,caption("はりに近い珠を数える"));break}
 case "triangle":{const [a,b,c]=d.s;const x=(b*b+c*c-a*a)/(2*c),y=Math.sqrt(Math.max(0,b*b-x*x)),scale=Math.min(210/c,128/y),baseX=160-c*scale/2,baseY=175;const p=[[baseX,baseY],[baseX+c*scale,baseY],[baseX+x*scale,baseY-y*scale]],s=svg("svg",{viewBox:"0 0 320 205",role:"img","aria-label":"辺の長さ "+a+"、"+b+"、"+c+"cmの三角形"});s.append(svg("polygon",{points:p.map(v=>v.join(",")).join(" "),fill:"#dbe9fa",stroke:"#234b7a","stroke-width":3}));for(const [i,j,v] of [[0,1,c],[1,2,a],[2,0,b]])s.append(svg("text",{x:(p[i][0]+p[j][0])/2,y:(p[i][1]+p[j][1])/2+(i===0&&j===1?18:-8),"text-anchor":"middle","font-size":14,fill:"#172b42","paint-order":"stroke",stroke:"white","stroke-width":3},v+"cm"));root.append(s);break}
 case "circle":{const s=svg("svg",{viewBox:"0 0 280 190",role:"img","aria-label":d.askRadius?"直径"+2*d.r+"cmの円":"半径"+d.r+"cmの円"});s.append(svg("circle",{cx:140,cy:91,r:69,fill:"#edf5ff",stroke:"#234b7a","stroke-width":3}),svg("line",{x1:d.askRadius?71:140,y1:91,x2:209,y2:91,stroke:"#a84620","stroke-width":4}),svg("circle",{cx:140,cy:91,r:4,fill:"#172b42"}),svg("text",{x:d.askRadius?140:175,y:81,"text-anchor":"middle",fill:"#172b42","font-size":15},(d.askRadius?2*d.r:d.r)+"cm"));root.append(s,caption("● は円の中心。図は実寸ではありません。"));break}
 case "mass":{const box=el("div",undefined,"mass-blocks");for(let i=0;i<d.kg;i++)box.append(el("span","1kg","weight-block"));if(d.g)box.append(el("span",d.g+"g","weight-block partial"));root.append(box,caption("1kgのおもりとgのおもり"));break}
 }
}
let resultSaved=false;
function savedProgress(){try{return P?P.read(localStorage,unitIds):null}catch{return null}}
function refreshResume(){const p=savedProgress(),pending=p?.enabled&&unit?p.records[unit.id]?.pending:[];$("resume-review").hidden=!pending?.length; if(pending?.length)$("resume-review").textContent="記録した"+pending.length+"問を復習する"}
function reset(next,indices=null){resultSaved=false;refreshResume();mode=next;queue=indices?[...indices]:Array.from({length:10},(_,i)=>i);reviewing=!!indices;index=0;first=0;attempts=0;answered=false;done=false;missed=[];render()}
function current(){return M.makeQuestion(unit.id,queue[index])}
function render(){
 if(!unit)return;
 $("example-mode").setAttribute("aria-pressed",String(mode==="example"));$("practice-mode").setAttribute("aria-pressed",String(mode==="practice"));
 $("work-card").hidden=done;$("foundation-result").hidden=!done;
 if(done){
 $("result-title").textContent=reviewing?"まちがい直しができたね！":"10問できたね！";
 $("score").textContent="最初の答えで正解した問題："+first+" / "+queue.length+"問。最後まで取り組めたね。";
 const same=M.units.filter(u=>u.grade===unit.grade),next=same[same.indexOf(unit)+1],plan=M.reviewPlan(unit.id,missed),root=$("review-items");
 $("next-unit").hidden=!next;if(next){$("next-unit").href="#"+next.id;$("next-unit").textContent="次："+next.title}
 $("review-summary").hidden=plan.indices.length===0;root.replaceChildren();
 for(const idx of plan.indices){const q=M.makeQuestion(unit.id,idx),item=el("article",undefined,"review-item");item.append(el("strong",(idx+1)+"問目："+q.prompt),el("p",q.explanation,"micro"));root.append(item)}
 const related=M.units.find(u=>u.id===plan.relatedUnit);$("related-unit").hidden=!related;if(related){$("related-unit").href="#"+related.id;$("related-unit").textContent="関連する学習："+related.title}
 $("related-path").href="../#path-"+plan.path;
 const saved=savedProgress();$("save-result").hidden=!(saved?.enabled)||resultSaved;$("save-result").disabled=resultSaved;$("record-message").textContent=resultSaved?"この結果を記録しました。":saved?.enabled?"結果を記録すると、学習マップから復習できます。":"記録したいときは学習マップで記録を有効にしてください。";
 return
 }
 const q=current();$("question-counter").textContent=mode==="example"?"見てわかる　例 "+(index+1):(reviewing?"まちがい直し ":"第 ")+(index+1)+" / "+queue.length+" 問";$("progress").hidden=mode==="example";$("progress").max=queue.length;$("progress").value=index+(answered?1:0);
 $("question-prompt").textContent=q.prompt;draw(q);
 $("example-actions").hidden=mode!=="example";$("answer-options").hidden=mode!=="practice";$("answer-options").replaceChildren();
 if(mode==="practice")for(const choice of q.choices){const b=el("button",choice,"foundation-answer");b.type="button";b.dataset.answer=choice;b.disabled=answered;b.addEventListener("click",()=>check(choice));$("answer-options").append(b)}
 $("feedback").hidden=true;$("next-question").hidden=!(mode==="practice"&&answered);
}
function feedback(t){$("feedback").textContent=t;$("feedback").hidden=false}
function check(choice){if(answered||mode!=="practice"||done)return;attempts++;const q=current();if(choice!==q.answer){if(!missed.includes(queue[index]))missed.push(queue[index]);feedback("もう一度 考えよう。"+q.hint);return}if(attempts===1)first++;answered=true;for(const b of $("answer-options").children)b.disabled=true;$("progress").value=index+1;feedback("正解！ "+q.explanation);$("next-question").hidden=false;goFocus($("next-question"))}
function route(){const id=M.questionRoute(location.hash);unit=M.units.find(u=>u.id===id)||null;$("choose-view").hidden=!!unit;$("learn-view").hidden=!unit;if(unit){$("unit-title").textContent=unit.title;$("unit-grade").textContent=unit.grade+"年生向け・おすすめ";$("unit-goal").textContent=unit.goal;$("back-grade").href="../#grade-"+unit.grade;reset("example");goFocus($("unit-title"))}else window.scrollTo(0,0)}
$("example-mode").addEventListener("click",()=>{if(mode!=="example"||done)reset("example")});
$("practice-mode").addEventListener("click",()=>{if(mode!=="practice"||done)reset("practice")});
$("show-example").addEventListener("click",()=>{const q=current();feedback(q.explanation)});
$("another-example").addEventListener("click",()=>{index=(index+1)%10;render()});
$("next-question").addEventListener("click",()=>{if(!answered)return;if(index===queue.length-1){done=true;render();goFocus($("result-title"));return}index++;attempts=0;answered=false;render();goFocus($("question-prompt"))});
$("save-result").addEventListener("click",()=>{if(!done||resultSaved||!P)return;const s=savedProgress();if(!s?.enabled)return;const next=P.record(s,unit.id,unitIds,reviewing?{kind:"review",queue,missed}:{kind:"full",first,missed});if(next===s){$("record-message").textContent="この復習結果は元の記録と一致しません。全10問の結果から記録してください。";return}if(P.write(localStorage,next)){resultSaved=true;refreshResume();render()}else $("record-message").textContent="記録できませんでした。ブラウザーの保存設定を確認してください。"});
$("resume-review").addEventListener("click",()=>{const s=savedProgress(),q=s?.enabled&&unit?s.records[unit.id]?.pending:[];if(q?.length){reset("practice",q);goFocus($("question-prompt"))}});
window.addEventListener("storage",e=>{if(e.key===P?.KEY||e.key===null){refreshResume();if(done)render()}});
$("retry").addEventListener("click",()=>reset("practice"));
$("retry-missed").addEventListener("click",()=>{if(!done||missed.length===0)return;reset("practice",M.reviewPlan(unit.id,missed).indices);goFocus($("question-prompt"))});document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});window.addEventListener("hashchange",route);unitList();route();
})();