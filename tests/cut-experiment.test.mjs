import test from "node:test";import assert from "node:assert/strict";import M from "../guide/cut-experiment-model.js";import {readFileSync} from "node:fs";
// Integer enumeration of each edge's intersection, independent of section().
// L is a multiple of 4 and normal entries are 0..3, so scaling by 6 gives exact integers.
function independent(L,n,t){
 const out=new Set();
 for(let axis=0;axis<3;axis++)for(const a of [0,L])for(const b of [0,L]){
  const p=[0,0,0],other=[0,1,2].filter(i=>i!==axis);p[other[0]]=a;p[other[1]]=b;
  const rem=t-p.reduce((s,v,i)=>s+v*n[i],0);
  if(n[axis]===0){if(rem===0){out.add(p.map(v=>6*v).join(","));p[axis]=L;out.add(p.map(v=>6*v).join(","))}}
  else if(rem>=0&&rem<=L*n[axis]){p[axis]=rem/n[axis];out.add(p.map(v=>Math.round(6*v)).join(","))}
 }
 return out
}
test("CE1 132 conditions: exact independent edge intersections, plane, area, symmetry and four views",()=>{
 let count=0;const discovered=new Set();
 for(const topic of M.topics)for(const L of M.sizes)for(let step=1;step<=M.maxStep(topic.id);step++){
  const q={topic:topic.id,L,step},s=M.scene(q),expected=independent(L,topic.normal,s.t);count++;discovered.add(s.count);
  assert.deepEqual(new Set(s.vertices.map(p=>p.map(v=>Math.round(v*6)).join(","))),expected);
  assert.equal(s.count,expected.size);assert.ok(s.count>=3&&s.count<=6&&s.area>0&&Number.isFinite(s.area));
  for(const p of s.vertices){assert.ok(p.every(v=>v>=-1e-8&&v<=L+1e-8));assert.ok(Math.abs(p.reduce((n,v,i)=>n+v*s.normal[i],0)-s.t)<1e-8)}
  const opposite=M.scene({...q,step:M.maxStep(topic.id)+1-step});assert.equal(s.count,opposite.count);assert.ok(Math.abs(s.area-opposite.area)<1e-7);
  const scaled=M.scene({...q,L:4});assert.ok(Math.abs(s.area-scaled.area*(L/4)**2)<1e-7);
  for(let v=0;v<4;v++){
   const d=M.drawing(q,v),a=M.drawing({...q,step:1},v);
   assert.deepEqual(d.bounds,a.bounds);assert.equal(d.edges.length,12);assert.equal(d.plane.length,4);assert.equal(d.vertices.length,s.count);
   for(const p of [...d.plane,...d.vertices,...d.edges.flat()]){assert.ok(p[0]>=d.bounds[0]-1e-7&&p[0]<=d.bounds[1]+1e-7);assert.ok(p[1]>=d.bounds[2]-1e-7&&p[1]<=d.bounds[3]+1e-7)}
  }
 }
 assert.equal(count,132);assert.deepEqual([...discovered].sort(),[3,4,5,6])
});
test("CE1 named examples, editing boundaries and stateless UI",()=>{
 assert.equal(M.scene(M.initial("flat")).name,"正方形");assert.equal(M.scene({...M.initial("corner"),step:2}).name,"正三角形");assert.equal(M.scene(M.initial("corner")).name,"正六角形");assert.equal(M.scene(M.initial("uneven")).count,5);assert.equal(M.scene(M.initial("vertical")).count,4);
 assert.equal(M.change({...M.initial("corner"),step:1},-1).step,1);assert.throws(()=>M.scene({...M.initial("corner"),step:0}));assert.throws(()=>M.drawing(M.initial(),4));
 assert.ok(!/localStorage|sessionStorage|fetch\(/.test(readFileSync(new URL("../guide/cut-experiment.js",import.meta.url),"utf8")))
});
