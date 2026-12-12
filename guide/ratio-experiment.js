(()=>{"use strict";const M=globalThis.MathRatioExperiment;if(!M)return;
const $=id=>document.getElementById(id),E=(t,v,c)=>{const n=document.createElement(t);if(v!==undefined)n.textContent=String(v);if(c)n.className=c;return n},B=(v,fn)=>{const b=E("button",v);b.type="button";b.addEventListener("click",fn);return b},S=(t,a={},v)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",t);for(const [k,w] of Object.entries(a))n.setAttribute(k,String(w));if(v!==undefined)n.textContent=String(v);return n};
let q=M.initial(),history=[],revealed=false,projecting=false;
const ink="#284a65",blue="#a9cbed",gold="#f2d38b",edge="#718da2",labels={base:"もとにする量（100%）",amount:"くらべる量",pct:"割合",a:"Aの比",b:"Bの比",unit:"1部分の量"};
const format=(k,v)=>v+(k==="pct"?"%":"");
function focus(id,sel){$(id).querySelector(sel)?.focus({preventScroll:true})}
function update(next){next=M.config(next);if(JSON.stringify(next)!==JSON.stringify(q)){history.push(q);if(history.length>60)history.shift();q=next;revealed=false}render()}
function options(root,values,current,fn){root.replaceChildren(...values.map(([v,t])=>{const b=B(t,()=>{fn(v);focus(root.id,'[data-value="'+v+'"]')});b.dataset.value=v;b.setAttribute("aria-pressed",String(v===current));return b}))}
function svg(label){return S("svg",{viewBox:"0 0 360 245",role:"img","aria-label":label})}
function text(n,x,y,v,opts={}){n.append(S("text",{x,y,"font-size":12,fill:ink,"font-weight":700,"text-anchor":"middle",...opts},v))}
function quantities(s){
 const n=svg("同じ数量の縮尺で、もとにする量とくらべる量を表示。"+(revealed?"割合 "+s.pct+"%。":"")),x=24,w=312,u=w/s.domain,ref=x+s.base*u;
 const bar=(y,v,color,id)=>{n.append(S("rect",{x,y,width:w,height:32,fill:"#fff",stroke:edge,"stroke-width":1,rx:3}));if(v>0)n.append(S("rect",{x,y,width:v*u,height:32,fill:color,stroke:ink,"stroke-width":1,"data-re-bar":id,"data-quantity":v}));else n.append(S("line",{x1:x,y1:y,x2:x,y2:y+32,stroke:ink,"stroke-width":2,"data-re-bar":id,"data-quantity":"0"}))};
 text(n,x,20,"もとにする量："+s.base,{"text-anchor":"start","font-size":14});bar(30,s.base,blue,"base");
 text(n,ref,77,"100%",{"font-size":11,"text-anchor":ref>320?"end":ref<45?"start":"middle"});
 text(n,x,104,"くらべる量："+(q.topic==="rate"&&!revealed?"？":s.amount),{"text-anchor":"start","font-size":14});bar(115,s.amount,gold,"amount");
 n.append(S("line",{x1:ref,y1:82,x2:ref,y2:154,stroke:"#865b25","stroke-width":1.8,"stroke-dasharray":"4 3","data-re-reference":"true"}));
 const step=s.domain/4;for(let v=0;v<=s.domain;v+=step){const xx=x+v*u;n.append(S("line",{x1:xx,y1:165,x2:xx,y2:172,stroke:edge}));text(n,xx,184,v,{"font-size":10})}
 n.append(S("line",{x1:x,y1:165,x2:x+w,y2:165,stroke:edge}));
 text(n,180,220,revealed?s.pct+"% ＝ "+s.rate+"倍":q.topic==="amount"?"100%の位置と くらべよう":"割合は "+q.pct+"% のまま",{"font-size":15});
 return n
}
function split(s){
 const n=svg("AとBを同じ大きさの部分に分けた図。Aは"+q.a+"部分、Bは"+q.b+"部分。"),x=24,w=312,u=w/s.partCount;
 text(n,180,20,"全体："+s.total,{"font-size":15});
 for(const [i,side] of s.cells.entries()){
  n.append(S("rect",{x:x+i*u,y:44,width:u,height:51,fill:side==="a"?blue:gold,stroke:ink,"stroke-width":1,"data-re-part":side}));
  if(s.partCount<=10)text(n,x+(i+.5)*u,75,q.unit,{"font-size":10})
 }
 const mid=x+q.a*u;
 for(const [a,b] of [[x,mid],[mid,x+w]])n.append(S("path",{d:"M"+a+" 108 v8 H"+b+" v-8",fill:"none",stroke:ink,"stroke-width":1.4}));
 text(n,x+q.a*u/2,135,"A",{"font-size":14});text(n,mid+q.b*u/2,135,"B",{"font-size":14});
 // Stack the labels rather than spilling outside narrow 1:8 groups.
 text(n,90,171,"A："+q.a+"部分");text(n,270,171,"B："+q.b+"部分");
 text(n,90,193,revealed?String(s.left):"？");text(n,270,193,revealed?String(s.right):"？");
 text(n,180,223,"1部分 ＝ "+q.unit,{"font-size":15});return n
}
function controls(){
 $("re-controls").replaceChildren(...Object.entries(M.fields(q.topic)).map(([k,values])=>{
  const root=E("section",undefined,"re-control");root.append(E("h3",labels[k]));
  const row=E("div",undefined,"re-step"),v=E("output",format(k,q[k]));v.dataset.reValue=k;
  const buttons=[-1,1].map(d=>{const b=B(d===-1?"−":"＋",()=>{update(M.change(q,k,d));focus("re-controls",'[data-field="'+k+'"][data-delta="'+d+'"]')});b.dataset.field=k;b.dataset.delta=String(d);b.disabled=d===-1?q[k]===values[0]:q[k]===values.at(-1);b.setAttribute("aria-label",labels[k]+(d===-1?"を減らす":"を増やす"));return b});
  row.append(buttons[0],v,buttons[1]);root.append(row);
  if(k==="base"||k==="pct"){
   const group=E("div",undefined,"re-options");group.setAttribute("role","group");group.setAttribute("aria-label",labels[k]+"を選ぶ");
   for(const val of values){const b=B(format(k,val),()=>{update({...q,[k]:val});focus("re-controls",'[data-preset="'+k+'"][data-value="'+val+'"]')});b.dataset.preset=k;b.dataset.value=String(val);b.setAttribute("aria-pressed",String(q[k]===val));group.append(b)}root.append(group)
  }return root
 }))
}
function render(){
 const s=M.scene(q),part=q.topic==="split";
 options($("re-topics"),M.topics.map(t=>[t.id,t.title]),q.topic,v=>{if(v!==q.topic)update(M.initial(v))});controls();
 $("re-control-title").textContent=part?"比と 1部分を 変える":q.topic==="amount"?"同じ量を くらべる":"同じ割合を くらべる";
 $("re-given").textContent=part?"A：B ＝ "+q.a+"："+q.b:q.topic==="amount"?"もとにする量だけ変えても、くらべる量は "+q.amount+" のまま。":"もとにする量が変わっても、割合は "+q.pct+"% のまま。";
 $("re-heading").textContent=part?"AとBは いくつ？":q.topic==="amount"?"何％に なるかな？":"くらべる量は いくつ？";
 $("re-diagram").replaceChildren(part?split(s):quantities(s));
 $("re-caption").textContent=part?"同じ大きさの1部分を 数えよう":q.topic==="amount"?"青：100%の量 ／ 黄色：くらべる量":"青：100%の量 ／ 黄色：同じ割合の量";
 $("re-result").hidden=!revealed;$("re-reveal").hidden=revealed;$("re-hide").hidden=!revealed;
 let answer,eq;
 if(part){
  answer="A "+s.left+" ／ B "+s.right;
  eq=[q.a+" ＋ "+q.b+" ＝ "+s.partCount+"（部分の合計）",s.total+" ÷ "+s.partCount+" ＝ "+q.unit+"（1部分）",q.unit+" × "+q.a+" ＝ "+s.left+"（A）",q.unit+" × "+q.b+" ＝ "+s.right+"（B）",s.left+"： "+s.right+" ＝ "+s.reduced[0]+"： "+s.reduced[1]+"（簡単な比）","全体に対する割合： A "+q.a+"/"+s.partCount+"、B "+q.b+"/"+s.partCount]
 }else{
  answer=q.topic==="amount"?s.pct+"%（"+s.rate+"倍）":String(s.amount);
  eq=q.topic==="amount"?[s.amount+" ÷ "+s.base+" ＝ "+s.rate,s.rate+" × 100 ＝ "+s.pct+"%"]:[q.pct+"% ＝ "+s.rate,s.base+" × "+s.rate+" ＝ "+s.amount];
  eq.push("くらべる量：もとにする量 ＝ "+s.ratio[0]+"： "+s.ratio[1])
 }
 $("re-answer").textContent=revealed?answer:"";$("re-equations").replaceChildren(...(revealed?eq.map(t=>E("p",t)):[]));$("re-undo").disabled=!history.length;
}
$("re-reveal").addEventListener("click",()=>{revealed=true;render();$("re-hide").focus({preventScroll:true})});$("re-hide").addEventListener("click",()=>{revealed=false;render();$("re-reveal").focus({preventScroll:true})});
$("re-example").addEventListener("click",()=>update(M.initial(q.topic)));$("re-undo").addEventListener("click",()=>{if(history.length){q=history.pop();revealed=false;render()}});
function project(on){projecting=on;document.body.classList.toggle("re-projecting",on);$("re-project").setAttribute("aria-pressed",String(on));$("re-project").textContent=on?"大型表示を終了":"大型表示";$("re-project").focus({preventScroll:true})}
$("re-project").addEventListener("click",()=>project(!projecting));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&projecting){e.preventDefault();project(false)}});document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});render();
})();
