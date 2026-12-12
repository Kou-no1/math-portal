(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathVolumeExperiment=m})(globalThis,function(){
"use strict";
const version="VE1",topics=[{id:"box",title:"直方体",icon:"▦"},{id:"step",title:"段差のある立体",icon:"▟"}],fields=[["w","横",2,5],["d","奥行き",2,5],["h","高い方の高さ",2,5],["low","低い方の高さ",1,4]];
const validTopic=t=>topics.some(x=>x.id===t),parseTopic=t=>validTopic(t)?t:"step";
function config(topic,q){
 if(!validTopic(topic)||!q||typeof q!=="object")throw RangeError("volume configuration");
 const out={};
 for(const [k,,min,max] of fields.slice(0,topic==="box"?3:4)){
  const v=q[k];if(!Number.isInteger(v)||v<min||v>max||(k==="low"&&v>=q.h))throw RangeError(k);
  out[k]=v;
 }
 return out
}
function initial(topic){return config(topic,topic==="box"?{w:4,d:3,h:3}:{w:4,d:3,h:4,low:2})}
function change(topic,raw,k,delta){
 const q=config(topic,raw),field=fields.slice(0,topic==="box"?3:4).find(f=>f[0]===k);
 if(!field||![1,-1].includes(delta))throw RangeError("dimension change");
 const max=k==="low"?q.h-1:field[3];
 q[k]=Math.max(field[2],Math.min(max,q[k]+delta));
 if(topic==="step"&&q.low>=q.h)q.low=q.h-1;
 return config(topic,q)
}
function key(c){return c.join(",")}
function scene(topic,raw){
 const q=config(topic,raw),{w,d,h}=q,split=Math.ceil(w/2);
 const heights=Array.from({length:d},()=>Array.from({length:w},(_,x)=>topic==="step"&&x>=split?q.low:h));
 const cells=[];
 for(let y=0;y<d;y++)for(let x=0;x<w;x++)for(let z=0;z<heights[y][x];z++)cells.push([x,y,z]);
 const layers=Array.from({length:h},(_,z)=>{
  const rows=heights.map(r=>r.map(n=>n>z?1:0));
  const count=rows.flat().reduce((a,b)=>a+b,0);
  return {z,rows,count}
 });
 const total=cells.length,baseArea=w*d,highArea=split*d;
 const formula=topic==="box"?w+"×"+d+"×"+h+" ＝ "+total:w+"×"+d+"×"+q.low+" ＋ "+split+"×"+d+"×"+(h-q.low)+" ＝ "+total;
 const alternative=topic==="box"?baseArea+"×"+h+" ＝ "+total:split+"×"+d+"×"+h+" ＋ "+(w-split)+"×"+d+"×"+q.low+" ＝ "+total;
 return {topic,q,heights,cells,layers,total,split,baseArea,highArea,formula,alternative,layerFormula:layers.map(l=>l.count).join(" ＋ ")+" ＝ "+total}
}
function displayCells(s,layer=null){if(layer===null)return s.cells.map(c=>[...c]);if(!Number.isInteger(layer)||layer<0||layer>=s.q.h)throw RangeError("layer");return s.cells.filter(c=>c[2]<=layer).map(c=>[...c])}
function faces(cells){
 const set=new Set(cells.map(key)),out=[];
 for(const [x,y,z] of cells){
  for(const [side,neighbor,vertices] of [
   ["top",[x,y,z+1],[[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]]],
   ["x",[x+1,y,z],[[x+1,y,z],[x+1,y+1,z],[x+1,y+1,z+1],[x+1,y,z+1]]],
   ["y",[x,y+1,z],[[x,y+1,z],[x+1,y+1,z],[x+1,y+1,z+1],[x,y+1,z+1]]]
  ])if(!set.has(key(neighbor)))out.push({side,cell:[x,y,z],vertices,depth:vertices.reduce((n,p)=>n+p[0]+p[1]+p[2],0)/4});
 }
 return out.sort((a,b)=>a.depth-b.depth||a.side.localeCompare(b.side))
}
return {version,topics,fields,parseTopic,config,initial,change,scene,displayCells,faces};
});
