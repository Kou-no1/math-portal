import test from "node:test";import assert from "node:assert/strict";import M from "../guide/fraction-experiment-model.js";import {readFileSync} from "node:fs";
const fractions=Array.from({length:5},(_,i)=>Array.from({length:i+3},(_,n)=>({n,d:i+2}))).flat();
test("FE1 75 equal fraction transformations: exact conservation, gcd and visual unit count",()=>{
 let count=0;
 for(const a of fractions)for(const factor of M.factors){
  const s=M.scene({...M.initial(),a,factor});count++;
  assert.equal(a.n*s.expanded.d,s.expanded.n*a.d);assert.equal(a.n*s.simple.d,s.simple.n*a.d);
  assert.equal(s.expanded.d,a.d*factor);assert.equal(s.expanded.n,a.n*factor);
  assert.equal(M.gcd(s.simple.n,s.simple.d),1);
  assert.equal(M.units(s.expanded).flat().filter(Boolean).length,s.expanded.n);
  assert.equal(M.units(s.simple).flat().filter(Boolean).length,s.simple.n)
 }
 assert.equal(count,75)
});
test("FE1 1250 compare/add configurations: independent LCM, comparison, exact sum and two equal units",()=>{
 let count=0;
 for(const topic of ["common","add"])for(const a of fractions)for(const b of fractions){
  const s=M.scene({...M.initial(topic),a,b});count++;
  let common=1;while(common%a.d||common%b.d)common++;
  assert.equal(s.common,common);assert.equal(s.left.n*a.d,a.n*common);assert.equal(s.right.n*b.d,b.n*common);
  assert.equal(s.comparison,Math.sign(a.n*b.d-b.n*a.d));
  assert.equal(s.sum.n*a.d*b.d,(a.n*b.d+b.n*a.d)*s.sum.d);
  assert.equal(s.simple.n*s.sum.d,s.sum.n*s.simple.d);assert.equal(M.gcd(s.simple.n,s.simple.d),1);
  const units=M.units(s.sum);assert.equal(units.length,s.sum.n>s.sum.d?2:1);assert.ok(units.every(u=>u.length===common));assert.equal(units.flat().filter(Boolean).length,s.sum.n)
 }
 assert.equal(count,1250)
});
test("FE1 boundary edits, integer and improper fraction representation, stateless UI",()=>{
 const q=M.initial("add");assert.equal(M.display(M.scene(q).sum),"17/12");assert.equal(M.display({n:2,d:1}),"2");
 assert.equal(M.change({...q,a:{n:6,d:6}},"a","d",-1).a.n,5);
 assert.equal(M.change({...q,a:{n:0,d:2}},"a","n",-1).a.n,0);
 assert.throws(()=>M.paint(q,"a",4));assert.throws(()=>M.units({n:3,d:1}));
 assert.ok(!/localStorage|sessionStorage|fetch\(/.test(readFileSync(new URL("../guide/fraction-experiment.js",import.meta.url),"utf8")))
});
