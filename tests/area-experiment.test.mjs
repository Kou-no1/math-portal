import test from "node:test";import assert from "node:assert/strict";import M from "../guide/area-experiment-model.js";import {readFileSync} from "node:fs";
// Independent signed polygon area and convex intersection by clipping.
// The source L outline is non-convex; its partition pieces are all convex.
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const signed=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0]},0)/2,area=p=>Math.abs(signed(p));
function intersect(a,b){let out=a.map(p=>[...p]);const sign=Math.sign(signed(b));for(let i=0;i<b.length&&out.length;i++){const u=b[i],v=b[(i+1)%b.length],prev=out;out=[];for(let j=0;j<prev.length;j++){const p=prev[j],q=prev[(j+1)%prev.length],d=sign*cross(u,v,p),e=sign*cross(u,v,q),pin=d>=-1e-9,qin=e>=-1e-9;if(pin)out.push(p);if(pin!==qin){const t=d/(d-e);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}}}return out.length>2?area(out):0}
function* configs(topic,i=0,q={}){const f=M.fields[topic];if(i===f.length){if(topic==="l"){yield {...q,split:"h"};yield {...q,split:"v"}}else yield {...q};return}const [k,,lo,hi]=f[i];for(let n=lo;n<=hi;n++)yield* configs(topic,i+1,{...q,[k]:n})}
test("AE1 exhaustive legal integer dimensions: exact area, congruent copy or equal-area cut, no overlap, correct assembled outline",()=>{let count=0;for(const t of M.topics)for(const q of configs(t.id)){const s=M.scene(t.id,q,3),original=area(s.outline);assert.equal(original,s.area);assert.equal(s.parts.reduce((a,p)=>a+area(p.polygon),0),original);assert.equal(s.assembled.reduce((a,p)=>a+area(p.polygon),0),s.copied?original*2:original);assert.ok(intersect(s.assembled[0].polygon,s.assembled[1].polygon)<1e-8);if(s.resultOutline)assert.equal(area(s.resultOutline),s.wholeArea);if(s.copied){assert.equal(area(s.assembled[0].polygon),area(s.assembled[1].polygon));const lengths=p=>p.map((a,i)=>{const b=p[(i+1)%p.length];return (a[0]-b[0])**2+(a[1]-b[1])**2}).sort((a,b)=>a-b);assert.deepEqual(lengths(s.assembled[0].polygon),lengths(s.assembled[1].polygon))}else assert.ok(intersect(s.parts[0].polygon,s.parts[1].polygon)<1e-8);assert.equal(M.scene(t.id,q,0).visible.length,0);assert.equal(M.scene(t.id,q,1).visible.length,2);assert.ok(s.formula.includes(String(s.area)));count++}assert.equal(count,1110);assert.throws(()=>M.scene("para",{b:2,h:3,s:1},0));assert.throws(()=>M.scene("tri",M.initial("tri"),4));assert.equal(M.change("para",{b:3,h:2,s:1},"b",-1).b,3);const c=JSON.parse(readFileSync(new URL("../catalog.json",import.meta.url),"utf8"));assert.equal(c.admissions.areaExperiment.topics,4);assert.equal(c.admissions.areaExperiment.newQuestionConditions,0);assert.ok(!/localStorage|sessionStorage|fetch\(/.test(readFileSync(new URL("../guide/area-experiment.js",import.meta.url),"utf8")))});

test("AE1 measurement guides: all 1110 configurations show true lengths, perpendicular height, and no premature transformed measurements",()=>{
 let count=0;
 for(const {id} of M.topics)for(const q of configs(id)){
  count++;
  for(let stage=0;stage<=3;stage++){
   const s=M.scene(id,q,stage),source=M.measurements(s,true),result=M.measurements(s,false);
   const expected=id==="l"?{width:q.w,height:q.h,"cut-width":q.cutW,"cut-height":q.cutH}:id==="trap"?{base:q.b,height:q.h,top:q.a}:{base:q.b,height:q.h};
   assert.deepEqual(Object.fromEntries(source.map(g=>[g.id,g.length])),expected);
   if(stage<2||id==="l")assert.deepEqual(result,[]);
   else assert.deepEqual(Object.fromEntries(result.map(g=>[g.id,g.length])),{base:id==="trap"?q.a+q.b:q.b,height:q.h});
   for(const g of [...source,...result]){
    const [dx,dy]=g.to.map((v,i)=>v-g.from[i]);
    assert.ok(dx===0||dy===0);assert.ok(Math.abs(Math.hypot(dx,dy)-g.length)<1e-9);
    assert.ok([g.from,g.to,g.label,...g.extensions.flat(),...(g.rightAngle||[])].flat().every(Number.isFinite));
    if(g.rightAngle){assert.equal(g.id,"height");const [a,b,c]=g.rightAngle;assert.equal(a[1],b[1]);assert.equal(b[0],c[0]);assert.ok(Math.abs(b[0]-a[0]-(c[1]-b[1]))<1e-9);assert.equal(dy,q.h)}
   }
   if(id!=="l"){assert.ok(source.find(g=>g.id==="height").rightAngle);if(stage>=2)assert.ok(result.find(g=>g.id==="height").rightAngle)}
  }
 }
 assert.equal(count,1110)
});
