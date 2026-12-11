(()=>{"use strict";const M=globalThis.MathWaterExperiment;if(!M)return;
const $=id=>document.getElementById(id),E=(t,v,c)=>{const n=document.createElement(t);if(v!==undefined)n.textContent=String(v);if(c)n.className=c;return n},B=(v,fn)=>{const b=E("button",v);b.type="button";b.addEventListener("click",fn);return b},S=(t,a={},v)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",t);for(const [k,w] of Object.entries(a))n.setAttribute(k,String(w));if(v!==undefined)n.textContent=String(v);return n};
let topic=M.parseTopic(new URLSearchParams(location.search).get("topic")),q=M.initial(topic),stage=0,history=[],projecting=false;
const ink="#284a65",water="#9dd8ed",deep="#227d9f",gold="#edc673";
function svg(label){return S("svg",{viewBox:"0 0 360 256",role:"img","aria-label":label})}
function tank(s,after){
 const hidden=after&&stage===0,final=after&&stage>0,reveal=stage===2;
 const n=svg(hidden?"実験後の水位を予想":after?"実験後の水そう。"+(reveal?"水位"+s.levelExact+"cm。":"")+(s.spill?"水があふれる。":""):"はじめの水そう。横"+q.w+"cm、奥行き"+q.d+"cm、高さ"+q.h+"cm。水位"+s.initialLevel+"cm。");
 if(hidden){n.append(S("text",{x:180,y:142,"text-anchor":"middle","font-size":64,"font-weight":750,fill:"#8fa3b8"},"？"));return n}
 // Front elevation and overhead plan share the same cm-to-pixel unit before and after.
 const u=18,x=22+(8-q.w)*u/2,y=195-q.h*u,w=q.w*u,h=q.h*u,level=final?s.level:s.initialLevel,wy=195-level*u,planX=210+(8-q.w)*u/2,planY=116-q.d*u/2;
 const rect=(x,y,width,height,attrs)=>n.append(S("rect",{x,y,width,height,...attrs})),line=(x1,y1,x2,y2,attrs)=>n.append(S("line",{x1,y1,x2,y2,stroke:ink,"stroke-width":1.3,...attrs})),label=(x,y,v,size=11,fill=ink)=>n.append(S("text",{x,y,fill,"font-size":size,"text-anchor":"middle","dominant-baseline":"middle","font-weight":700},v));
 rect(x,wy,w,level*u,{fill:water,"data-we-water":after?"after":"before"});
 for(let i=1;i<q.w;i++)line(x+i*u,y,x+i*u,195,{stroke:"#b5c6d0","stroke-dasharray":"2 3"});
 for(let i=1;i<q.h;i++)line(x,195-i*u,x+w,195-i*u,{stroke:"#b5c6d0","stroke-dasharray":"2 3"});
 n.append(S("path",{d:"M"+x+" "+y+" V195 H"+(x+w)+" V"+y,fill:"none",stroke:ink,"stroke-width":2.3,"stroke-linejoin":"round"}));
 line(x,y,x+w,y,{stroke:ink,"stroke-dasharray":"3 3"});
 if(level>0)line(x,wy,x+w,wy,{stroke:deep,"stroke-width":2.4,"data-we-surface":after?"after":"before"});
 if(final&&topic==="sink"){
  line(x,195-s.initialLevel*u,x+w,195-s.initialLevel*u,{stroke:"#734811","stroke-dasharray":"5 3","stroke-width":1.7,"data-we-initial-surface":"true"});
  rect(x+w/2-u,195-q.block*u,2*u,q.block*u,{fill:gold,stroke:"#79521b","stroke-width":1.5,"data-we-block":"true"});
 }
 label(x+w/2,215,q.w+" cm",12);label(x+w/2,233,"正面",11);
 label(x+w/2,y-12,q.h+" cm の高さ",11);
 if(final&&s.spill>0){n.append(S("path",{d:"M"+(x+w)+" "+y+" q10 2 11 14 v15",fill:"none",stroke:deep,"stroke-width":3,"stroke-linecap":"round","data-we-spill":"true"}));label(x+w/2,22,"水が あふれた！",12,deep)}
 rect(planX,planY,w,q.d*u,{fill:level>0?water:"#fff",stroke:ink,"stroke-width":1.8});
 for(let i=1;i<q.w;i++)line(planX+i*u,planY,planX+i*u,planY+q.d*u,{stroke:"#8baabd","stroke-width":.7});
 for(let i=1;i<q.d;i++)line(planX,planY+i*u,planX+w,planY+i*u,{stroke:"#8baabd","stroke-width":.7});
 if(final&&topic==="sink")rect(planX+w/2-u,planY+q.d*u/2-u,2*u,2*u,{fill:gold,stroke:"#79521b","stroke-width":1.5,"data-we-block-plan":"true"});
 label(planX+w/2,planY-13,q.w+" × "+q.d+" cm",12);label(planX+w/2,215,"真上",11);
 if(final&&reveal)label(x+w/2,246,"水位 "+s.levelExact+" cm",10);
 else if(!after&&level>0)label(x+w/2,246,"水位 "+s.initialLevel+" cm",10);
 return n
}
function focus(id,selector){$(id).querySelector(selector)?.focus({preventScroll:true})}
function options(id,values,selected,fn){$(id).replaceChildren(...values.map(([value,t])=>{const b=B(t,()=>{fn(value);focus(id,'[data-value="'+value+'"]')});b.dataset.value=value;b.setAttribute("aria-pressed",String(value===selected));return b}))}
function update(next){if(JSON.stringify(next)!==JSON.stringify(q)){history.push({...q});if(history.length>60)history.shift();q=next;stage=0}render()}
function pick(v){if(v===topic)return;topic=v;q=M.initial(topic);stage=0;history=[];render()}
function render(){
 const s=M.scene(topic,q),reveal=stage===2;
 options("we-topics",M.topics.map(t=>[t.id,t.icon+" "+t.title]),topic,pick);
 $("we-fields").replaceChildren(...M.fields(topic,q).map(([k,label,min,max,step,unit])=>{
  const row=E("div",undefined,"we-field"),name=E("span",label,"we-field-name"),v=E("output",q[k]+" "+unit);
  const controls=[-1,1].map(d=>{const b=B(d===-1?"−":"＋",()=>{update(M.change(topic,q,k,d));focus("we-fields",'[data-field="'+k+'"][data-delta="'+d+'"]')});b.dataset.field=k;b.dataset.delta=String(d);b.disabled=d===-1?q[k]<=min:q[k]>=max;b.setAttribute("aria-label",label+"を"+step+unit+(d===-1?"減らす":"増やす"));return b});
  v.dataset.weValue=k;row.append(name,controls[0],v,controls[1]);return row
 }));
 $("we-given").textContent=topic==="fill"?"注ぐ水："+q.amount+" mL":"底に沈める立体：横2 × 奥行き2 × 高さ"+q.block+" cm";
 $("we-before").replaceChildren(tank(s,false));$("we-after").replaceChildren(tank(s,true));
 $("we-after-title").textContent=stage===0?"どうなるかな？":"実験後の 水そう";
 $("we-caption").textContent=stage===0?"1 / 3｜水位を 予想しよう":stage===1?"2 / 3｜水面を 比べよう":"3 / 3｜式で 確かめよう";
 $("we-result").hidden=!reveal;$("we-block-result").hidden=topic!=="sink";
 $("we-level").textContent=reveal?"水位 "+s.levelExact+" cm":"";
 $("we-capacity").textContent=reveal?s.capacity+" cm³":"";
 $("we-retained").textContent=reveal?s.waterAfter+" mL":"";
 $("we-overflow").textContent=reveal?s.spill+" mL":"";
 $("we-displacement").textContent=reveal&&topic==="sink"?s.displacement+" cm³":"";
 const equations=[q.w+" × "+q.d+" ＝ "+s.base+" cm²（底面積）",s.base+" × "+q.h+" ＝ "+s.capacity+" cm³（容積）"];
 if(topic==="sink")equations.push(s.base+" × "+q.start+" ＝ "+s.waterBefore+" cm³（はじめの水）","2 × 2 × "+q.block+" ＝ "+s.displacement+" cm³（沈めた立体）",s.waterBefore+" ＋ "+s.displacement+" ＝ "+s.occupiedBeforeSpill+" cm³（あふれる前の体積の合計）");
 if(s.spill>0)equations.push(s.occupiedBeforeSpill+" − "+s.capacity+" ＝ "+s.spill+" mL（あふれた水）");
 equations.push((topic==="sink"?s.waterAfter+" ＋ "+s.displacement+" ＝ "+s.occupied+" cm³（水面の下）":s.waterAfter+" mL ＝ "+s.occupied+" cm³（残った水）"),s.occupied+" ÷ "+s.base+" ＝ "+s.levelExact+" cm（水位）");
 if(topic==="sink")equations.push("水位の上昇： "+s.riseExact+" cm");
 $("we-equations").replaceChildren(...(reveal?equations.map(t=>E("p",t)):[]));
 $("we-undo").disabled=!history.length;$("we-prev").disabled=stage===0;$("we-reset").disabled=stage===0;$("we-next").disabled=stage===2;$("we-next").textContent=stage===0?"実験する ▶":stage===1?"式を 確かめる ▶":"確かめた！";
}
function advance(d){stage=Math.max(0,Math.min(2,stage+d));render()}
$("we-next").addEventListener("click",()=>advance(1));$("we-prev").addEventListener("click",()=>advance(-1));$("we-reset").addEventListener("click",()=>{stage=0;render()});$("we-example").addEventListener("click",()=>update(M.initial(topic)));$("we-undo").addEventListener("click",()=>{if(history.length){q=history.pop();stage=0;render()}});
function project(on){projecting=on;document.body.classList.toggle("we-projecting",on);$("we-project").setAttribute("aria-pressed",String(on));$("we-project").textContent=on?"大型表示を終了":"大型表示";$("we-project").focus({preventScroll:true})}
$("we-project").addEventListener("click",()=>project(!projecting));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&projecting){e.preventDefault();project(false)}else if(projecting&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();advance(e.key==="ArrowRight"?1:-1)}});document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});render();
})();
