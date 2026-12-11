import test from "node:test";import assert from "node:assert/strict";import S from "../ability/shape-start-model.js";import A from "../ability/model.js";import {readFileSync} from "node:fs";
const key=ps=>ps.map(p=>p.join(",")).sort().join(";");
test("SF1 64 stable conditions: independent point/path/rotation/reflection checks and unique visible options",()=>{
 const ids=new Set(),sigs=new Set();
 for(const t of S.topics){assert.ok(A.node(t.ability));for(const level of S.levels)for(let i=0;i<8;i++){
 const q=S.question(t.id,level,i);assert.deepEqual(q,S.question(t.id,level,i));assert.ok(!ids.has(q.id));ids.add(q.id);const sig=JSON.stringify([q.topic,q.n,q.source,q.steps||q.op||null]);assert.ok(!sigs.has(sig),q.id);sigs.add(sig);assert.ok(q.source.every(p=>S.valid(p,q.n)));assert.ok(S.correct(q,q.answer));
 if(t.id==="position")assert.equal(q.answer,q.source[0].join(","));
 else if(t.id==="path"){let [x,y]=q.source[0];for(const d of q.steps){if(d==="right")x++;if(d==="left")x--;if(d==="down")y++;if(d==="up")y--;assert.ok(S.valid([x,y],q.n))}assert.equal(q.answer,[x,y].join(","));assert.deepEqual(q.path.at(-1),[x,y]);assert.equal(q.path.length,q.steps.length+1)}
 else{const m=q.n-1,expected=q.source.map(([x,y])=>q.op==="cw"?[m-y,x]:q.op==="ccw"?[y,m-x]:q.op==="half"?[m-x,m-y]:q.op==="flipX"?[m-x,y]:[x,m-y]);assert.equal(key(q.target),key(expected));assert.equal(q.choices.length,4);assert.equal(new Set(q.choices.map(key)).size,4);assert.equal(key(q.choices[Number(q.answer)]),key(expected));assert.ok(q.choices.every(ps=>ps.length===q.source.length&&ps.every(p=>S.valid(p,q.n))));assert.equal(q.choices.filter(ps=>key(ps)===key(expected)).length,1)}
 }}assert.equal(ids.size,64);assert.throws(()=>S.question("bad",1,0));assert.throws(()=>S.question("turn",1,8));assert.throws(()=>S.trace([0,0],["left"],3));assert.equal(S.parseTopic("bad"),"position");assert.equal(S.parseLevel("2"),2);
 const src=readFileSync(new URL("../ability/shape-start.js",import.meta.url),"utf8");assert.ok(!/localStorage|sessionStorage|fetch\(/.test(src));const c=JSON.parse(readFileSync(new URL("../catalog.json",import.meta.url),"utf8"));assert.equal(c.admissions.shapeStart.conditions,64);
});
test("every grid position returns after four turns or two reflections",()=>{for(let y=0;y<5;y++)for(let x=0;x<5;x++){const p=[[x,y]];let rotated=p;for(let i=0;i<4;i++)rotated=S.transform(rotated,5,"cw");assert.deepEqual(rotated,p);for(const op of ["flipX","flipY"])assert.deepEqual(S.transform(S.transform(p,5,op),5,op),p)}});
