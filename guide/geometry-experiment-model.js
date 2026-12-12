(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("../ability/shape-start-model.js"));else root.MathGeometryExperiment=factory(root.MathShapeStart)})(globalThis,function(S){
"use strict";if(!S)throw Error("shape model required");
const version="GE1",topics=[{id:"turn",title:"回転",icon:"↻"},{id:"mirror",title:"線対称・反転",icon:"⇄"},{id:"view",title:"積み木の見え方",icon:"▣"}],turns=[{id:"cw",title:"右に90°"},{id:"half",title:"180°"},{id:"ccw",title:"左に90°"}],mirrors=[{id:"flipX",title:"たての軸"},{id:"flipY",title:"横の軸"}],sides=[{id:"front",title:"正面"},{id:"right",title:"右側"}],n=5,cubeN=3;
const valid=(p,size)=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isInteger(v)&&v>=0&&v<size),key=p=>p.join(","),same=(a,b)=>key(a)===key(b);
function cells(raw){if(!Array.isArray(raw)||raw.length>n*n||raw.some(p=>!valid(p,n))||new Set(raw.map(key)).size!==raw.length)throw RangeError("shape");return raw.map(p=>[...p]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])}
function initialShape(){return [[1,1],[1,2],[1,3],[2,3],[3,3]]}
function toggle(raw,p){const ps=cells(raw);if(!valid(p,n))throw RangeError("cell");return cells(ps.some(a=>same(a,p))?ps.filter(a=>!same(a,p)):[...ps,p])}
function transform(raw,op){if(![...turns,...mirrors].some(o=>o.id===op))throw RangeError("op");return cells(S.transform(cells(raw),n,op))}
function frame(raw,op,stage){const ps=cells(raw);if(!Number.isInteger(stage)||stage<0||stage>4)throw RangeError("stage");const target=transform(ps,op),topic=mirrors.some(o=>o.id===op)?"mirror":"turn",q={n,topic,op,source:ps,target};if(!ps.length)return {stage,angle:(topic==="mirror"||op==="half"?180:op==="ccw"?-90:90)*stage/4,axis:op==="flipX"?"vertical":op==="flipY"?"horizontal":null,center:[n/2,n/2],polygons:[],tracked:-1,marker:null,target};return {...S.transformationFrame(q,stage),target}}
function heights(raw){if(!Array.isArray(raw)||raw.length!==cubeN||raw.some(r=>!Array.isArray(r)||r.length!==cubeN||r.some(v=>!Number.isInteger(v)||v<0||v>3)))throw RangeError("heights");return raw.map(r=>[...r])}
function initialHeights(){return [[1,2,0],[3,1,2],[0,2,1]]}
function changeHeight(raw,p,delta){const h=heights(raw);if(!valid(p,cubeN)||![1,-1].includes(delta))throw RangeError("height change");h[p[1]][p[0]]=Math.max(0,Math.min(3,h[p[1]][p[0]]+delta));return h}
function projection(raw,side,stage){const h=heights(raw);if(!sides.some(s=>s.id===side)||!Number.isInteger(stage)||stage<0||stage>cubeN)throw RangeError("projection");const q={n:cubeN,topic:"view",side,heights:h};return S.projectionFrame(q,stage)}
function parseTopic(v){return topics.some(t=>t.id===v)?v:"turn"}
return {version,topics,turns,mirrors,sides,n,cubeN,cells,initialShape,toggle,transform,frame,heights,initialHeights,changeHeight,projection,parseTopic};
});
