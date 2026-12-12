(()=>{"use strict";const M=globalThis.MathVolumeExperiment;if(!M)return;
const $=id=>document.getElementById(id),E=(t,v,c)=>{const n=document.createElement(t);if(v!==undefined)n.textContent=String(v);if(c)n.className=c;return n},B=(v,fn)=>{const b=E("button",v);b.type="button";b.addEventListener("click",fn);return b},S=(t,a={},v)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",t);for(const [k,w] of Object.entries(a))n.setAttribute(k,String(w));if(v!==undefined)n.textContent=String(v);return n};
let topic=M.parseTopic(new URLSearchParams(location.search).get("topic")),q=M.initial(topic),stage=0,layer=0,history=[],projecting=false;
const ink="#284a65",blue={top:"#b6d4ef",x:"#83afd6",y:"#6899c5"},gold={top:"#f7dc8f",x:"#e9b95b",y:"#cc9740"};
function svg(label){return S("svg",{viewBox:"0 0 360 280",role:"img","aria-label":label})}
function solid(s){
 const show=stage===0?s.q.h-1:layer,draw=M.displayCells(s,show),fs=M.faces(draw),node=svg(stage===0?"元の立体。横"+q.w+"cm、奥行き"+q.d+"cm、高さ"+q.h+"cm":"下から"+(show+1)+"段までの立体。選んだ段を金色で示す");
 node.dataset.veStage=String(stage);
 // The whole bounding box sets the scale; changing the layer cannot zoom the drawing.
 const p=([x,y,z])=>[(x-y)*25,(x+y)*13-z*28];
 const corners=[0,q.w].flatMap(x=>[0,q.d].flatMap(y=>[0,q.h].map(z=>p([x,y,z]))));
 const minX=Math.min(...corners.map(v=>v[0])),maxX=Math.max(...corners.map(v=>v[0])),minY=Math.min(...corners.map(v=>v[1])),maxY=Math.max(...corners.map(v=>v[1]));
 const scale=Math.min(304/(maxX-minX),222/(maxY-minY)),ox=180-(minX+maxX)*scale/2,oy=131-(minY+maxY)*scale/2;
 const xy=v=>{const [x,y]=p(v);return [ox+x*scale,oy+y*scale]};
 for(const f of fs){const palette=stage!==0&&f.cell[2]===show?gold:blue;node.append(S("polygon",{points:f.vertices.map(v=>xy(v).join(",")).join(" "),fill:palette[f.side],stroke:ink,"stroke-width":1.15,"stroke-linejoin":"round","data-ve-face":f.side,"data-ve-layer":f.cell[2]}))}
 node.append(S("text",{x:180,y:265,fill:ink,"font-size":13,"font-weight":750,"text-anchor":"middle"},stage===0?"1辺 1cm の積み木":"金色：下から "+(show+1)+"段目"));
 return node
}
function section(s){
 const node=svg(stage===0?"立体の体積を予想":"下から"+(layer+1)+"段目の断面");
 if(stage===0){node.append(S("text",{x:180,y:146,"text-anchor":"middle","font-size":64,"font-weight":750,fill:"#8fa3b8"},"？"));return node}
 const rows=s.layers[layer].rows,u=Math.min(44,252/q.w,190/q.d),x0=180-q.w*u/2,y0=121-q.d*u/2;
 for(let y=0;y<q.d;y++)for(let x=0;x<q.w;x++){
  const filled=rows[y][x]===1;
  node.append(S("rect",{x:x0+x*u,y:y0+y*u,width:u,height:u,fill:filled?"#f7dc8f":"#fff",stroke:filled?ink:"#a0b4c9","stroke-width":1.3,"stroke-dasharray":filled?"none":"3 3","data-ve-section":x+","+y,"data-filled":filled?"1":"0"}));
 }
 node.append(S("text",{x:180,y:249,fill:ink,"font-size":15,"font-weight":750,"text-anchor":"middle"},stage===2?"断面積："+s.layers[layer].count+" cm²（"+s.layers[layer].count+"個）":"この段の積み木は何個？"));
 return node
}
function focus(id,selector){$(id).querySelector(selector)?.focus({preventScroll:true})}
function options(id,values,selected,fn){
 const root=$(id);root.replaceChildren(...values.map(([value,t])=>{const b=B(t,()=>{fn(value);focus(id,'[data-value="'+value+'"]')});b.dataset.value=value;b.setAttribute("aria-pressed",String(String(selected)===String(value)));return b}))
}
function update(next){if(JSON.stringify(next)!==JSON.stringify(q)){history.push({...q});if(history.length>60)history.shift();q=next;stage=0;layer=0}render()}
function pick(v){if(v===topic)return;topic=v;q=M.initial(topic);stage=0;layer=0;history=[];render()}
function render(){
 const s=M.scene(topic,q);
 options("ve-topics",M.topics.map(t=>[t.id,t.icon+" "+t.title]),topic,pick);
 $("ve-fields").replaceChildren(...M.fields.slice(0,topic==="box"?3:4).map(([k,label,min,max])=>{
  if(k==="h"&&topic==="box")label="高さ";if(k==="low")max=q.h-1;
  const row=E("div",undefined,"ve-field"),name=E("span",label,"ve-field-name"),v=E("output",q[k]+" cm");
  const controls=[-1,1].map(d=>{const b=B(d===-1?"−":"＋",()=>{update(M.change(topic,q,k,d));focus("ve-fields",'[data-field="'+k+'"][data-delta="'+d+'"]')});b.dataset.field=k;b.dataset.delta=String(d);b.disabled=d===-1?q[k]<=min:q[k]>=max;b.setAttribute("aria-label",label+(d===-1?"を減らす":"を増やす"));return b});
  v.dataset.veValue=k;row.append(name,controls[0],v,controls[1]);return row
 }));
 $("ve-solid").replaceChildren(solid(s));$("ve-section").replaceChildren(section(s));
 $("ve-solid-title").textContent=stage===0?"もとの 立体":"下から "+(layer+1)+"段まで";
 $("ve-layer-title").textContent=stage===0?"何個あるかな？":"下から "+(layer+1)+"段目";
 $("ve-layers").hidden=stage===0;
 options("ve-layers",s.layers.map(l=>[String(l.z),(l.z+1)+"段目"+(stage===2?"｜"+l.count+"個":"")]),layer,v=>{layer=Number(v);render()});
 $("ve-caption").textContent=stage===0?"1 / 3｜体積を 予想しよう":stage===1?"2 / 3｜段を 選んで 数えよう":"3 / 3｜式で 確かめよう";
 $("ve-formula").hidden=stage!==2;
 $("ve-volume").textContent=stage===2?s.total+" cm³":"";
 $("ve-equation").textContent=stage===2?(topic==="step"?"下の直方体＋上の直方体：":"横×奥行き×高さ：")+s.formula:"";
 $("ve-other").textContent=stage===2?(topic==="step"?"左の直方体＋右の直方体：":"1段の個数×段数：")+s.alternative:"";
 $("ve-layer-sum").textContent=stage===2?"段ごとの個数： "+s.layerFormula+"（個）":"";
 $("ve-undo").disabled=!history.length;$("ve-prev").disabled=stage===0;$("ve-reset").disabled=stage===0;$("ve-next").disabled=stage===2;
 $("ve-next").textContent=stage===0?"段を 調べる ▶":stage===1?"式を 確かめる ▶":"確かめた！";
}
function advance(d){stage=Math.max(0,Math.min(2,stage+d));render()}
$("ve-next").addEventListener("click",()=>advance(1));$("ve-prev").addEventListener("click",()=>advance(-1));$("ve-reset").addEventListener("click",()=>{stage=0;layer=0;render()});$("ve-example").addEventListener("click",()=>update(M.initial(topic)));$("ve-undo").addEventListener("click",()=>{if(history.length){q=history.pop();stage=0;layer=0;render()}});
function project(on){projecting=on;document.body.classList.toggle("ve-projecting",on);$("ve-project").setAttribute("aria-pressed",String(on));$("ve-project").textContent=on?"大型表示を終了":"大型表示";$("ve-project").focus({preventScroll:true})}
$("ve-project").addEventListener("click",()=>project(!projecting));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&projecting){e.preventDefault();project(false)}else if(projecting&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();advance(e.key==="ArrowRight"?1:-1)}});document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});render();
})();
