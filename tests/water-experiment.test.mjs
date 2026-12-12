import test from "node:test";import assert from "node:assert/strict";import M from "../guide/water-experiment-model.js";import {readFileSync} from "node:fs";
test("WE1 all 5375 legal configurations: conservation, exact capacity, clamped surface, full immersion",()=>{
 let count=0,overflows=0;
 for(const topic of ["fill","sink"])for(let w=4;w<=8;w++)for(let d=4;d<=8;d++)for(let h=4;h<=8;h++){
  const configs=topic==="fill"?Array.from({length:31},(_,i)=>({w,d,h,amount:i*20})):Array.from({length:h-2},(_,i)=>Array.from({length:3},(_,j)=>({w,d,h,start:i+3,block:j+1}))).flat();
  for(const q of configs){
   count++;const s=M.scene(topic,q),base=w*d,capacity=w*d*h,volume=topic==="fill"?q.amount:base*q.start,object=topic==="sink"?2*2*q.block:0;
   const expectedSpill=Math.max(0,volume+object-capacity);
   assert.equal(s.base,base);assert.equal(s.capacity,capacity);assert.equal(s.displacement,object);assert.equal(s.spill,expectedSpill);assert.equal(s.waterAfter+s.spill,volume);assert.equal(s.occupied,s.waterAfter+object);assert.equal(s.level,Math.min(h,(volume+object)/base));assert.ok(s.level>=0&&s.level<=h&&s.waterAfter>=0);
   assert.ok(Math.abs(s.level*base-s.occupied)<1e-8);
   if(topic==="sink"){assert.ok(s.level>=q.block);assert.ok(s.level>=q.start)}
   if(expectedSpill){overflows++;assert.equal(s.level,h);assert.equal(s.occupied,capacity)}
  }
 }
 assert.equal(count,5375);assert.ok(overflows>0)
});
test("WE1 exact rational height, boundary edits and stateless UI",()=>{
 assert.equal(M.exact(68,20),"3.4");assert.equal(M.exact(80,24),"3と1/3");assert.equal(M.exact(2,3),"2/3");assert.equal(M.exact(0,6),"0");assert.equal(M.exact(40,8),"5");
 assert.equal(M.scene("sink",{w:4,d:5,h:6,start:6,block:3}).spill,12);
 assert.deepEqual(M.change("sink",{w:4,d:5,h:5,start:5,block:2},"h",-1),{w:4,d:5,h:4,start:4,block:2});
 assert.equal(M.change("fill",M.initial("fill"),"amount",1).amount,100);assert.throws(()=>M.scene("fill",{w:4,d:5,h:6,amount:1}));assert.throws(()=>M.scene("sink",{w:4,d:5,h:4,start:5,block:3}));
 assert.ok(!/localStorage|sessionStorage|fetch\(/.test(readFileSync(new URL("../guide/water-experiment.js",import.meta.url),"utf8")));
});
