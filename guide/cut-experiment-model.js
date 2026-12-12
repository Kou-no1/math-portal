(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("../admissions/spatial-advanced-model.js"));else root.MathCutExperiment=factory(root.MathSpatialAdvanced)})(globalThis,function(S){
"use strict";if(!S)throw Error("spatial model required");
const version="CE1",topics=[{id:"flat",title:"水平に切る",normal:[0,0,1],step:2},{id:"vertical",title:"縦の斜め",normal:[1,1,0],step:4},{id:"corner",title:"3方向に斜め",normal:[1,1,1],step:6},{id:"uneven",title:"傾きの違う斜め",normal:[1,2,3],step:10}],sizes=[4,8,12],names={3:"三角形",4:"四角形",5:"五角形",6:"六角形"};
const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/Math.hypot(...a));
function topic(id){const t=topics.find(x=>x.id===id);if(!t)throw RangeError("topic");return t}
function maxStep(id){return 4*topic(id).normal.reduce((a,b)=>a+b,0)-1}
function config(raw){if(!raw||!sizes.includes(raw.L)||!Number.isInteger(raw.step)||raw.step<1||raw.step>maxStep(raw.topic))throw RangeError("configuration");return {topic:raw.topic,L:raw.L,step:raw.step}}
function initial(id="corner",L=4){return config({topic:id,L,step:topic(id).step})}
function change(raw,delta){const q=config(raw);if(![-1,1].includes(delta))throw RangeError("change");q.step=Math.max(1,Math.min(maxStep(q.topic),q.step+delta));return q}
function scene(raw){
 const q=config(raw),normal=topic(q.topic).normal.slice(),t=q.L*q.step/4,s=S.section(q.L,normal,t),count=s.vertices.length;
 if(!names[count])throw Error("invalid section vertex count");
 const regular=s.sideLengths.every(a=>Math.abs(a-s.sideLengths[0])<1e-7)&&s.vertices.every((a,i)=>{
  const b=s.vertices[(i+1)%count],c=s.vertices[(i+2)%count],u=unit(sub(a,b)),v=unit(sub(c,b));return Math.abs(dot(u,v)-Math.cos((count-2)*Math.PI/count))<1e-7
 });
 return {...s,q,normal,t,count,name:regular&&count===4?"正方形":regular&&count===3?"正三角形":regular&&count===6?"正六角形":names[count],regular}
}
function plane(L,n,t){
 const center=[L/2,L/2,L/2],c=add(center,mul(n,(t-dot(center,n))/dot(n,n))),u=unit(cross(n,n[0]===0&&n[1]===0?[1,0,0]:[0,0,1])),v=unit(cross(n,u)),a=L*.91;
 return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>add(add(c,mul(u,x*a)),mul(v,y*a)))
}
function project(p,view){
 let [x,y,z]=p;if(view===1)[x,y]=[-y,x];else if(view===2)[x,y]=[-x,-y];else if(view===3)[x,y]=[y,-x];
 return [x*.87-y*.62,x*.38+y*.54-z*.95]
}
function drawing(raw,view){
 if(!Number.isInteger(view)||view<0||view>3)throw RangeError("view");
 const s=scene(raw),{L,topic:id}=s.q,n=s.normal,projector=p=>project(p,view),rectangle=plane(L,n,s.t),cube=S.corners(L);
 const all=[...cube,...plane(L,n,L/4),...plane(L,n,L*maxStep(id)/4)].map(projector),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
 return {s,plane:rectangle.map(projector),vertices:s.vertices.map(projector),edges:S.edges(L).map(e=>e.map(projector)),bounds:[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)]}
}
return {version,topics,sizes,names,maxStep,config,initial,change,scene,plane,drawing};
});
