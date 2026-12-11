(()=>{"use strict";const M=globalThis.MathCutExperiment;if(!M)return;
const $=id=>document.getElementById(id),E=(t,v)=>{const n=document.createElement(t);if(v!==undefined)n.textContent=String(v);return n},B=(v,fn)=>{const b=E("button",v);b.type="button";b.addEventListener("click",fn);return b},S=(t,a={},v)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",t);for(const [k,w] of Object.entries(a))n.setAttribute(k,String(w));if(v!==undefined)n.textContent=String(v);return n};
const ink="#284a65";let q=M.initial(),view=0,revealed=false,guess=null,history=[],projecting=false,sliderStart=null;const found=new Set();
function svg(label){return S("svg",{viewBox:"0 0 360 280",role:"img","aria-label":label})}
function cube(d){
 const n=svg("1辺"+q.L+"cmの立方体と切る面。"+(revealed?"断面を黄色で表示。":"切断後の形は予想中。")), [xmin,xmax,ymin,ymax]=d.bounds,u=Math.min(316/(xmax-xmin),220/(ymax-ymin)),ox=180-(xmin+xmax)*u/2,oy=130-(ymin+ymax)*u/2,xy=([x,y])=>[ox+x*u,oy+y*u],points=ps=>ps.map(p=>xy(p).join(",")).join(" ");
 n.append(S("polygon",{points:points(d.plane),fill:"#b8d9ef","fill-opacity":.48,stroke:"#6297b3","stroke-width":1.2,"stroke-dasharray":"6 3","data-ce-plane":"true"}));
 for(const e of d.edges){const [[x1,y1],[x2,y2]]=e.map(xy);n.append(S("line",{x1,y1,x2,y2,stroke:ink,"stroke-width":1.8,"stroke-linecap":"round","data-ce-edge":"true"}))}
 if(revealed){n.append(S("polygon",{points:points(d.vertices),fill:"#f5d78a","fill-opacity":.78,stroke:"#985c23","stroke-width":2.4,"stroke-linejoin":"round","data-ce-cut":"true"}));for(const p of d.vertices){const [cx,cy]=xy(p);n.append(S("circle",{cx,cy,r:3.7,fill:"#985c23",stroke:"#fff","stroke-width":.8,"data-ce-intersection":"true"}))}}
 n.append(S("text",{x:180,y:268,"text-anchor":"middle","font-size":13,"font-weight":750,fill:ink},revealed?"黄色：切ってできる断面":"水色：切る面"));
 return n
}
function section(s){
 const n=svg(revealed?s.name+"、頂点"+s.count+"個":"断面は予想中");
 if(!revealed){n.append(S("text",{x:180,y:145,"text-anchor":"middle","font-size":64,"font-weight":750,fill:"#8fa3b8"},"？"));return n}
 // Fixed scale for each cube size, independent of position and orientation.
 const u=125/q.L,xy=([x,y])=>[180+x*u,130-y*u],ps=s.planar.map(xy);
 n.append(S("polygon",{points:ps.map(p=>p.join(",")).join(" "),fill:"#f5d78a",stroke:"#985c23","stroke-width":2.4,"stroke-linejoin":"round","data-ce-planar":"true"}));
 for(const [i,[cx,cy]] of ps.entries()){n.append(S("circle",{cx,cy,r:4.4,fill:"#985c23",stroke:"#fff","stroke-width":1,"data-ce-vertex":i+1}));const vx=cx-180,vy=cy-130,dist=Math.hypot(vx,vy)||1;n.append(S("text",{x:cx+vx/dist*13,y:cy+vy/dist*13,fill:ink,"font-size":12,"font-weight":750,"text-anchor":"middle","dominant-baseline":"middle"},i+1))}
 n.append(S("text",{x:180,y:268,"text-anchor":"middle","font-size":13,"font-weight":750,fill:ink},"頂点を 数えてみよう"));
 return n
}
function focus(id,sel){$(id).querySelector(sel)?.focus({preventScroll:true})}
function options(id,values,current,fn){$(id).replaceChildren(...values.map(([v,t])=>{const b=B(t,()=>{fn(v);focus(id,'[data-value="'+v+'"]')});b.dataset.value=v;b.setAttribute("aria-pressed",String(v===current));return b}))}
function remember(old){history.push({...old});if(history.length>60)history.shift()}
function clear(){revealed=false;guess=null}
function update(next,record=true){next=M.config(next);if(JSON.stringify(q)!==JSON.stringify(next)){if(record)remember(q);q=next;clear()}render()}
function render(){
 const d=M.drawing(q,view),s=d.s;
 options("ce-topics",M.topics.map(t=>[t.id,t.title]),q.topic,v=>update(M.initial(v,q.L)));options("ce-sizes",M.sizes.map(v=>[String(v),v+" cm"]),String(q.L),v=>update({...q,L:Number(v)}));
 $("ce-slider").max=String(M.maxStep(q.topic));$("ce-slider").value=String(q.step);$("ce-position").textContent=q.step+" / "+M.maxStep(q.topic);$("ce-minus").disabled=q.step===1;$("ce-plus").disabled=q.step===M.maxStep(q.topic);
 $("ce-cube").replaceChildren(cube(d));$("ce-section").replaceChildren(section(s));
 $("ce-heading").textContent=revealed?s.name:"断面は 何角形？";$("ce-found").textContent=found.size+" / 4 種類の角の数を 発見！";
 $("ce-guess").hidden=revealed;options("ce-guess",[3,4,5,6].map(n=>[String(n),M.names[n]]),null,v=>answer(Number(v)));
 $("ce-result").hidden=!revealed;$("ce-answer").textContent=revealed?s.name+"・頂点 "+s.count+"個":"";
 $("ce-explain").textContent=revealed?(s.regular?"すべての辺の長さと角の大きさが等しい形だね。":"切る場所や傾きを変えると、辺の長さも変わるよ。"):"";
 $("ce-caption").textContent=!revealed?"切る位置を 動かして 予想しよう":guess===null?"切断面の形を 確かめよう":guess===s.count?"予想どおり！":"頂点を 数えてみよう。";
 $("ce-reveal").hidden=revealed;$("ce-reset").hidden=!revealed;$("ce-undo").disabled=!history.length;
}
function answer(v){guess=v;revealed=true;found.add(M.scene(q).count);render();$("ce-reset").focus({preventScroll:true})}
$("ce-minus").addEventListener("click",()=>update(M.change(q,-1)));$("ce-plus").addEventListener("click",()=>update(M.change(q,1)));
const slider=$("ce-slider");slider.addEventListener("input",()=>{if(!sliderStart)sliderStart={...q};update({...q,step:Number(slider.value)},false)});slider.addEventListener("change",()=>{if(sliderStart){if(sliderStart.step!==q.step)remember(sliderStart);sliderStart=null;render()}});
$("ce-view").addEventListener("click",()=>{view=(view+1)%4;render()});$("ce-example").addEventListener("click",()=>update(M.initial(q.topic,q.L)));$("ce-undo").addEventListener("click",()=>{if(history.length){q=history.pop();sliderStart=null;clear();render()}});
$("ce-reveal").addEventListener("click",()=>answer(null));$("ce-reset").addEventListener("click",()=>{clear();render();$("ce-guess").querySelector("button")?.focus({preventScroll:true})});
function project(on){projecting=on;document.body.classList.toggle("ce-projecting",on);$("ce-project").setAttribute("aria-pressed",String(on));$("ce-project").textContent=on?"大型表示を終了":"大型表示";$("ce-project").focus({preventScroll:true})}
$("ce-project").addEventListener("click",()=>project(!projecting));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&projecting){e.preventDefault();project(false)}});document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});render();
})();
