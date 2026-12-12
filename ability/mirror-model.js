(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathMirrorLab=m})(globalThis,function(){
"use strict";
const size=7,axis=3,skills=["G19","G20"],levels=["vertical","mixed"],supports=["guide","independent"],labels=["A","B","C"];
const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const valid=p=>Array.isArray(p)&&p.length===2&&p.every(n=>integer(n,0,size-1));
const same=(a,b)=>valid(a)&&valid(b)&&a[0]===b[0]&&a[1]===b[1];
function reflect(p,orientation){if(!valid(p)||!["vertical","horizontal"].includes(orientation))throw RangeError("point");return orientation==="vertical"?[2*axis-p[0],p[1]]:[p[0],2*axis-p[1]]}
function rng(seed){let x=seed>>>0;x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);x=(x^(x>>>16))>>>0;return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return Math.floor(x/4294967296*n)}}
function make(skill,level,seed){if(!skills.includes(skill)||!levels.includes(level)||!integer(seed,1,4294967295))throw RangeError("mirror settings");
const r=rng(seed),mixed=level==="mixed",orientation=mixed&&r(2)?"horizontal":"vertical",side=mixed&&r(2)?1:-1;
const p=(d,t)=>orientation==="vertical"?[axis+side*d,t]:[t,axis+side*d];
const d=1+r(3),t=r(7),source=skill==="G19"?[p(mixed&&r(5)===0?0:d,t)]:[];
if(skill==="G20"){const start=r(5),d1=1+r(2),d2=d1===1?2+r(2):1;source.push(p(d1,start),p(d1,start+2),p(mixed&&r(4)===0?0:d2,start+r(3)))}
return {skill,level,seed,orientation,source,target:source.map(v=>reflect(v,orientation))}}
function signature(q){return JSON.stringify([q.skill,q.level,q.orientation,q.source])}
function nextSeed(skill,level,seed,previous){let n=seed;for(let i=0;i<128;i++){n=n===4294967295?1:n+1;if(!previous||signature(make(skill,level,n))!==signature(previous))return n}return n}
function step(point,direction){if(!valid(point))throw RangeError("cursor");const delta={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[direction];if(!delta)return [...point];return point.map((v,i)=>Math.max(0,Math.min(size-1,v+delta[i])))}
function feedback(q,i,p){if(!valid(p)||!integer(i,0,q.source.length-1))return {correct:false,kind:"missing",text:"点を置いてみよう。"};
const src=q.source[i],target=q.target[i],j=q.orientation==="vertical"?0:1,k=1-j;
if(same(p,target))return {correct:true,kind:"correct",text:"折り目から同じ距離で、対応する位置だね。"};
if(p[k]!==src[k])return {correct:false,kind:"alignment",text:q.orientation==="vertical"?"元の点と同じ横の列にあるかな？":"元の点と同じ縦の列にあるかな？"};
if(Math.abs(p[j]-axis)!==Math.abs(src[j]-axis))return {correct:false,kind:"distance",text:"折り目からのマスの数を比べてみよう。"};
return {correct:false,kind:"side",text:"折り目をはさんだ反対側に置いてみよう。"}}
function assess(q,answers){const details=q.source.map((_,i)=>feedback(q,i,answers?.[i]));return {complete:q.source.every((_,i)=>valid(answers?.[i])),correct:details.every(d=>d.correct),details}}
// Orthographic projection of a flat sheet folding 0–180 degrees around the given axis.
function foldPreview(q,stage){if(!integer(stage,0,4)||!["vertical","horizontal"].includes(q.orientation)||!Array.isArray(q.source)||!q.source.every(valid))throw RangeError("fold preview");const factors=[1,Math.SQRT1_2,0,-Math.SQRT1_2,-1],j=q.orientation==="vertical"?0:1;return q.source.map(p=>p.map((v,i)=>i===j?axis+(v-axis)*factors[stage]:v))}
function distance(q,i){return Math.abs(q.source[i][q.orientation==="vertical"?0:1]-axis)}
return {size,axis,skills,levels,supports,labels,valid,same,reflect,make,signature,nextSeed,step,feedback,assess,distance,foldPreview};
});
