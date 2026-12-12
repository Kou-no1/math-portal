import test from "node:test";import assert from "node:assert/strict";import M from "../guide/net-experiment-model.js";import {readFileSync} from "node:fs";
// Independent integer orientation propagation: no trigonometric frame or vertex calls.
const negate=v=>v.map(x=>-x),sig=v=>v.join(",");
function independent(c){const map=new Map(c.map((p,i)=>[sig(p),i])),f=new Map([[0,[[1,0,0],[0,1,0],[0,0,1]]]]),queue=[0];let edges=0;
 for(let i=0;i<queue.length;i++){const j=queue[i],[x,y]=c[j],[u,v,n]=f.get(j);for(const [dx,dy,frame] of [[1,0,[n,v,negate(u)]],[-1,0,[negate(n),v,u]],[0,1,[u,n,negate(v)]],[0,-1,[u,negate(n),v]]]){const k=map.get(sig([x+dx,y+dy]));if(k===undefined)continue;edges++;if(!f.has(k)){f.set(k,frame);queue.push(k)}}}
 return f.size===6&&edges===10&&new Set([...f.values()].map(a=>sig(a[2]))).size===6
}
test("NE1 all 35 free hexominoes and all 8 symmetries: independent classification, stable canonical ID, 11 cube nets, 24 non-nets",()=>{
 assert.equal(M.gallery.length,35);assert.equal(new Set(M.gallery.map(g=>g.key)).size,35);let valid=0,invalid=0,foldableInvalid=0,cycle=0;
 for(const g of M.gallery){
  const result=M.classify(g.cells);assert.equal(result.id,g.id);assert.equal(result.valid,independent(g.cells));
  if(result.valid){valid++;assert.equal(result.opposites.length,3);assert.equal(new Set(result.opposites.flat()).size,6);assert.equal(result.groups.length,0)}
  else{invalid++;if(result.canFold){foldableInvalid++;assert.ok(result.groups.length>0)}else{cycle++;assert.equal(result.kind,"cycle")}}
  for(const reflected of [false,true]){
   let c=reflected?M.mirror(g.cells):g.cells;
   for(let k=0;k<4;k++){const r=M.classify(c);assert.equal(r.id,g.id);assert.equal(r.valid,result.valid);assert.equal(r.valid,independent(c));c=M.rotate(c)}
  }
  if(result.canFold)for(let v=0;v<4;v++){
   const initial=M.frame(g.cells,0,v);
   for(let k=0;k<=4;k++){const f=M.frame(g.cells,k,v);assert.deepEqual(f.bounds,initial.bounds);assert.equal(f.faces.length,6);assert.equal(new Set(f.faces.map(p=>p.i)).size,6);for(const p of f.faces)assert.ok(p.points.flat().every(Number.isFinite))}
  }
 }
 assert.equal(valid,11);assert.equal(invalid,24);assert.ok(foldableInvalid>0&&cycle>0)
});
test("NE1 edit limits, disconnected shape, no storage or transport",()=>{
 assert.equal(M.toggle([[0,0]],[0,0]).length,0);assert.equal(M.toggle(M.gallery[0].cells,[5,5]).length,6);
 assert.equal(M.classify([[0,0],[1,0],[2,0],[3,0],[4,0],[5,5]]).kind,"disconnected");assert.throws(()=>M.frame([[0,0]],1));
 assert.throws(()=>M.cells([[6,0]]));assert.throws(()=>M.cells([[0,0],[0,0]]));
 assert.ok(!/localStorage|sessionStorage|fetch\(/.test(readFileSync(new URL("../guide/net-experiment.js",import.meta.url),"utf8")));
});
