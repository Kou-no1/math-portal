import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import M from "../lab/model.js";
test("place decomposition and exact carry/borrow across all 0–999 numbers",()=>{
 for(let n=0;n<=999;n++){const p=M.placeParts(n);assert.equal(p.hundreds*100+p.tens*10+p.ones,n);for(const d of [-100,-10,-1,1,10,100])assert.equal(M.placeChange(n,d),n+d>=0&&n+d<=999?n+d:n)}
 assert.equal(M.placeChange(99,1),100);assert.equal(M.placeChange(100,-1),99);assert.throws(()=>M.placeParts(1000),RangeError);
});
test("angle geometry and allowed movement for each degree",()=>{
 for(let a=0;a<=180;a++){const p=M.anglePoint(a);const dx=p.x-160,dy=162-p.y;assert.ok(Math.abs(Math.hypot(dx,dy)-120)<1e-9);assert.ok(Math.abs(Math.atan2(dy,dx)*180/Math.PI-a)<1e-9);for(const d of [-10,-5,-1,1,5,10])assert.equal(M.angleSet(a,d),a+d>=0&&a+d<=180?a+d:a)}
 assert.equal(M.anglePoint(90).y,42);assert.throws(()=>M.anglePoint(181),RangeError);
});
test("all 210 percent states yield exact whole-number comparison quantities",()=>{
 for(let b=20;b<=200;b+=20)for(let p=0;p<=100;p+=5){const r=M.percentInfo(b,p);assert.ok(Number.isInteger(r.amount));assert.equal(r.amount*100,b*p);assert.equal(r.decimal,p/100);for(const [k,d] of [["base",-20],["base",20],["pct",-5],["pct",5]]){const z=M.ratioChange(b,p,k,d);assert.ok(Number.isInteger(M.percentInfo(z.base,z.pct).amount))}}
 assert.equal(M.percentInfo(200,25).amount,50);assert.throws(()=>M.percentInfo(0,25),RangeError);
});
test("six original modules, question banks and course links",()=>{
 const c=JSON.parse(readFileSync(new URL("../catalog.json",import.meta.url),"utf8")),lab=readFileSync(new URL("../lab/index.html",import.meta.url),"utf8"),home=readFileSync(new URL("../index.html",import.meta.url),"utf8");
 assert.equal(c.originalModules.length,6);assert.equal(c.originalModules.reduce((n,m)=>n+m.questionCount,0),60);
 for(const m of c.originalModules){const topic=m.url.split("#")[1];assert.equal(M.topicFromHash("#"+topic),topic);assert.ok(lab.includes('data-panel="'+topic+'"'));assert.ok(lab.includes('href="#'+topic+'"'));assert.ok(home.includes('href="'+m.url+'"'));assert.ok(c.learningPaths.some(p=>p.id===m.pathId))}
 for(const q of M.placeQuestions)assert.ok(Number.isInteger(M.placeParts(q).ones));
 for(const q of M.angleQuestions)assert.ok(Number.isFinite(M.anglePoint(q).x));
 for(const [b,p] of M.ratioQuestions)assert.ok(Number.isInteger(M.percentInfo(b,p).amount));
 assert.equal(M.placeQuestions.length,10);assert.equal(M.angleQuestions.length,10);assert.equal(M.ratioQuestions.length,10)
});
