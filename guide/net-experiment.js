(()=>{"use strict";const M=globalThis.MathNetExperiment;if(!M)return;
const $=id=>document.getElementById(id),E=(t,v,c)=>{const n=document.createElement(t);if(v!==undefined)n.textContent=String(v);if(c)n.className=c;return n},B=(v,fn)=>{const b=E("button",v);b.type="button";b.addEventListener("click",fn);return b},S=(t,a={},v)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",t);for(const [k,w] of Object.entries(a))n.setAttribute(k,String(w));if(v!==undefined)n.textContent=String(v);return n};
const colors=["#c6ddf3","#f2d49b","#bde1cf","#decff3","#f8cdd7","#c8e3ee"],ink="#284a65";
let selected=M.cells(M.gallery[0].cells),history=[],revealed=false,prediction=null,stage=0,view=0,page=0,projecting=false;
const tried=new Map(),found=new Set(),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function resetReveal(){revealed=false;prediction=null;stage=0;view=0}
function update(c){if(!same(c,selected)){history.push(selected);if(history.length>60)history.shift();selected=M.cells(c);resetReveal()}render()}
function undo(){if(history.length){selected=history.pop();resetReveal();render()}}
for(let y=0;y<M.size;y++)for(let x=0;x<M.size;x++){const b=B("",()=>update(M.toggle(selected,[x,y])));b.dataset.neCell=x+","+y;$("ne-board").append(b)}
function draw(result){
 const node=S("svg",{viewBox:"0 0 360 280",role:"img","aria-label":!revealed?"立方体になるか予想":result.canFold?"折り上げの途中。"+stage*25+"パーセント":result.reason});
 if(!revealed||!result.canFold){
  node.append(S("text",{x:180,y:135,"text-anchor":"middle","font-size":revealed?32:65,"font-weight":750,fill:"#8fa3b8"},revealed?"×":"？"));return node
 }
 const f=M.frame(selected,stage,view),[xmin,xmax,ymin,ymax]=f.bounds,u=Math.min(306/Math.max(xmax-xmin,.01),220/Math.max(ymax-ymin,.01)),ox=180-(xmin+xmax)*u/2,oy=140-(ymin+ymax)*u/2;
 const conflict=new Set(stage===4?result.groups.flat():[]);
 for(const face of f.faces){
  const points=face.points.map(([x,y])=>[ox+x*u,oy+y*u]),cx=points.reduce((n,p)=>n+p[0],0)/4,cy=points.reduce((n,p)=>n+p[1],0)/4;
  node.append(S("polygon",{points:points.map(p=>p.join(",")).join(" "),fill:colors[face.i],stroke:conflict.has(face.i)?"#b34828":ink,"stroke-width":conflict.has(face.i)?3:1.5,"stroke-dasharray":conflict.has(face.i)?"5 3":"none","stroke-linejoin":"round","data-ne-face":M.letters[face.i],"data-ne-conflict":conflict.has(face.i)?"1":"0"}));
  node.append(S("text",{x:cx,y:cy,"text-anchor":"middle","dominant-baseline":"middle","font-size":13,"font-weight":800,fill:ink,stroke:"#fff","stroke-width":2,"paint-order":"stroke"},M.letters[face.i]))
 }
 return node
}
function miniature(c){const node=S("svg",{viewBox:"0 0 76 76","aria-hidden":"true"}),w=Math.max(...c.map(p=>p[0]))+1,h=Math.max(...c.map(p=>p[1]))+1,u=Math.min(12,66/w,66/h),ox=38-w*u/2,oy=38-h*u/2;for(const [x,y] of c)node.append(S("rect",{x:ox+x*u,y:oy+y*u,width:u,height:u,fill:"#c6ddf3",stroke:ink,"stroke-width":.8}));return node}
function renderGallery(result){
 $("ne-page").textContent=(page+1)+" / 5 ページ";$("ne-page-prev").disabled=page===0;$("ne-page-next").disabled=page===4;
 $("ne-gallery").replaceChildren(...M.gallery.slice(page*7,page*7+7).map(g=>{
  const state=tried.has(g.id)?tried.get(g.id)?"○ 発見":"× 確認済み":"未確認";
  const b=B(undefined,()=>{update(g.cells);$("ne-gallery").querySelector('[data-ne-shape="'+g.id+'"]')?.focus({preventScroll:true})});
  b.dataset.neShape=String(g.id);b.setAttribute("aria-pressed",String(result.id===g.id));b.setAttribute("aria-label","形 "+(g.id+1)+"、"+state);b.append(miniature(g.cells),E("span","形 "+(g.id+1)),E("span",state));return b
 }))
}
function render(){
 const result=M.classify(selected),indices=new Map(selected.map((c,i)=>[c.join(","),i]));
 for(const b of $("ne-board").querySelectorAll("button")){const i=indices.get(b.dataset.neCell),[x,y]=b.dataset.neCell.split(",").map(Number);b.textContent=i===undefined?"":M.letters[i];b.style.backgroundColor=i===undefined?"":colors[i];b.setAttribute("aria-pressed",String(i!==undefined));b.setAttribute("aria-label",(y+1)+"行"+(x+1)+"列 "+(i===undefined?"未選択":"面 "+M.letters[i]));b.disabled=i===undefined&&selected.length===6}
 $("ne-count").textContent=selected.length+" / 6 枚";$("ne-found").textContent=found.size+" / 11";$("ne-tried").textContent=tried.size+" / 35 調べた";
 $("ne-heading").textContent=!revealed?"立方体に なるかな？":result.valid?"立方体に なる！":"立方体に ならない";
 $("ne-output").replaceChildren(draw(result));$("ne-predict").hidden=revealed;$("ne-yes").disabled=!result.complete;$("ne-no").disabled=!result.complete;
 $("ne-status").textContent=!revealed?(result.complete?"予想を 選ぼう":"6枚を えらぼう"):result.reason;
 $("ne-fold").hidden=!revealed||!result.canFold;$("ne-stage-label").textContent=stage*25+"%｜"+(stage===0?"開いた形":stage===4?"90° 折った形":"途中の形");$("ne-prev").disabled=stage===0;$("ne-next").disabled=stage===4;
 const relation=revealed&&stage===4&&result.canFold;
 $("ne-relations").hidden=!relation;$("ne-relations").textContent=relation?(result.valid?"向かい合う面： "+result.opposites.map(p=>p.map(i=>M.letters[i]).join(" ↔ ")).join(" ／ "):result.groups.length?"同じ向きの面： "+result.groups.map(p=>p.map(i=>M.letters[i]).join("・")).join(" ／ "):result.reason):"";
 $("ne-reset").hidden=!revealed;$("ne-clear").disabled=!selected.length;$("ne-undo").disabled=!history.length;$("ne-rotate").disabled=!selected.length;$("ne-mirror").disabled=!selected.length;
 renderGallery(result)
}
function answer(v){const result=M.classify(selected);if(!result.complete)return;prediction=v;revealed=true;stage=0;view=0;if(result.id!==null){tried.set(result.id,result.valid);if(result.valid)found.add(result.id);page=Math.floor(result.id/7)}render();$("ne-status").textContent=(prediction===result.valid?"予想どおり！ ":"確かめてみよう。 ")+result.reason;if(result.canFold)$("ne-next").focus({preventScroll:true});else $("ne-reset").focus({preventScroll:true})}
function advance(d){if(!revealed||!M.classify(selected).canFold)return;stage=Math.max(0,Math.min(4,stage+d));render()}
$("ne-clear").addEventListener("click",()=>update([]));$("ne-undo").addEventListener("click",undo);$("ne-rotate").addEventListener("click",()=>update(M.rotate(selected)));$("ne-mirror").addEventListener("click",()=>update(M.mirror(selected)));$("ne-yes").addEventListener("click",()=>answer(true));$("ne-no").addEventListener("click",()=>answer(false));$("ne-next").addEventListener("click",()=>advance(1));$("ne-prev").addEventListener("click",()=>advance(-1));$("ne-view").addEventListener("click",()=>{view=(view+1)%4;render()});$("ne-reset").addEventListener("click",()=>{resetReveal();render();$("ne-yes").focus({preventScroll:true})});
$("ne-page-prev").addEventListener("click",()=>{page=Math.max(0,page-1);render()});$("ne-page-next").addEventListener("click",()=>{page=Math.min(4,page+1);render()});
function project(on){projecting=on;document.body.classList.toggle("ne-projecting",on);$("ne-project").setAttribute("aria-pressed",String(on));$("ne-project").textContent=on?"大型表示を終了":"大型表示";$("ne-project").focus({preventScroll:true})}
$("ne-project").addEventListener("click",()=>project(!projecting));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&projecting){e.preventDefault();project(false)}else if(projecting&&revealed&&M.classify(selected).canFold&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();advance(e.key==="ArrowRight"?1:-1)}});document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus()});render();
})();
