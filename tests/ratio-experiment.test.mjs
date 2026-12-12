import test from "node:test";import assert from "node:assert/strict";import M from "../guide/ratio-experiment-model.js";import {readFileSync} from "node:fs";
function rational(s){const [whole,frac=""]=s.split(".");return [Number(whole+frac),10**frac.length]}
test("RE1 all 150 quantity and percentage configurations: exact decimal, ratio and chart domain",()=>{
 let count=0;
 for(const topic of ["amount","rate"])for(const base of M.bases)for(const v of topic==="amount"?M.amounts:M.rates){
  const s=M.scene(topic==="amount"?{topic,base,amount:v}:{topic,base,pct:v});count++;
  assert.equal(s.base2,base*2);assert.equal(s.amount2,topic==="amount"?v*2:base*v/50);
  const [pn,pd]=rational(s.pct),[rn,rd]=rational(s.rate);
  assert.equal(pn*s.base2,s.amount2*100*pd);assert.equal(rn*s.base2,s.amount2*rd);
  assert.equal(s.ratio[0]*s.base2,s.ratio[1]*s.amount2);
  assert.ok(s.amount>=0&&s.amount<=s.domain&&s.base<=s.domain);
  if(topic==="amount")assert.equal(s.amount,v);else assert.equal(Number(s.pct),v)
 }
 assert.equal(count,150);
 assert.equal(M.scene({topic:"amount",base:40,amount:200}).pct,"500");
 assert.equal(M.scene({topic:"rate",base:50,pct:25}).amount,12.5);
 assert.equal(M.scene({topic:"amount",base:80,amount:10}).rate,"0.125")
});
test("RE1 all 640 ratio splits: exact totals, reduced ratios and visual counts",()=>{
 let count=0;for(const a of M.parts)for(const b of M.parts)for(const unit of M.units){
  const s=M.scene({topic:"split",a,b,unit});count++;
  assert.equal(s.total,(a+b)*unit);assert.equal(s.left+s.right,s.total);assert.equal(s.left*b,s.right*a);assert.equal(s.reduced[0]*b,s.reduced[1]*a);
  for(let d=2;d<=Math.min(...s.reduced);d++)assert.ok(s.reduced[0]%d||s.reduced[1]%d);
  assert.equal(s.cells.filter(x=>x==="a").length,a);assert.equal(s.cells.filter(x=>x==="b").length,b)
 }assert.equal(count,640)
});
test("RE1 boundaries, input validation and stateless UI",()=>{
 assert.equal(M.change({topic:"amount",base:40,amount:60},"base",-1).base,40);
 assert.equal(M.change({topic:"rate",base:80,pct:200},"pct",1).pct,200);
 assert.equal(M.change({topic:"split",a:8,b:1,unit:50},"a",1).a,8);
 assert.throws(()=>M.scene({topic:"amount",base:0,amount:60}));assert.throws(()=>M.scene({topic:"split",a:0,b:1,unit:5}));assert.throws(()=>M.decimal(1,3));
 assert.ok(!/localStorage|sessionStorage|fetch\(/.test(readFileSync(new URL("../guide/ratio-experiment.js",import.meta.url),"utf8")))
});
