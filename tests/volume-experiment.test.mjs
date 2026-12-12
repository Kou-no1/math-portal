import test from "node:test";import assert from "node:assert/strict";import M from "../guide/volume-experiment-model.js";import {readFileSync} from "node:fs";
test("VE1 all 224 legal configurations: unit cubes, slices, independent volume identities and visible faces",()=>{
 let count=0;
 for(const topic of ["box","step"])for(let w=2;w<=5;w++)for(let d=2;d<=5;d++)for(let h=2;h<=5;h++)for(let low=1;low<=(topic==="box"?1:h-1);low++){
  const q=topic==="box"?{w,d,h}:{w,d,h,low},s=M.scene(topic,q),split=Math.ceil(w/2),expected=topic==="box"?w*d*h:split*d*h+(w-split)*d*low;
  assert.equal(s.total,expected);assert.equal(s.cells.length,expected);assert.equal(new Set(s.cells.map(c=>c.join(","))).size,expected);
  assert.equal(s.layers.reduce((a,l)=>a+l.count,0),expected);assert.equal(s.layers.length,h);
  for(let z=0;z<h;z++){
   const l=s.layers[z],n=topic==="box"||z<low?w*d:split*d;
   assert.equal(l.count,n);assert.equal(l.rows.flat().reduce((a,b)=>a+b,0),n);
   assert.equal(l.rows.length,d);assert.ok(l.rows.every(r=>r.length===w));
   assert.equal(s.cells.filter(c=>c[2]===z).length,n);
   for(let y=0;y<d;y++)for(let x=0;x<w;x++)assert.equal(l.rows[y][x],topic==="box"||z<low||x<split?1:0);
   const partial=M.displayCells(s,z);assert.equal(partial.length,s.layers.slice(0,z+1).reduce((a,l)=>a+l.count,0));assert.ok(partial.every(c=>c[2]<=z));
   const fs=M.faces(partial),set=new Set(partial.map(c=>c.join(",")));
   assert.ok(fs.length>0);assert.equal(new Set(fs.map(f=>f.cell.join(",")+f.side)).size,fs.length);
   for(const f of fs){const c=f.cell;assert.ok(set.has(c.join(",")));const next=[...c];next[["x","y","top"].indexOf(f.side)]++;assert.ok(!set.has(next.join(",")));assert.equal(f.vertices.length,4)}
   assert.equal(fs.filter(f=>f.side==="top").length,w*d)
  }
  assert.equal(M.displayCells(s).length,expected);assert.ok(s.formula.endsWith("＝ "+expected));assert.ok(s.alternative.endsWith("＝ "+expected));assert.ok(s.layerFormula.endsWith("＝ "+expected));count++
 }
 assert.equal(count,224)
});
test("VE1 bounds, clamping and stateless UI",()=>{
 assert.deepEqual(M.change("step",{w:4,d:3,h:3,low:2},"h",-1),{w:4,d:3,h:2,low:1});
 assert.equal(M.change("step",{w:4,d:3,h:3,low:2},"low",1).low,2);
 assert.throws(()=>M.scene("step",{w:4,d:3,h:3,low:3}));assert.throws(()=>M.change("box",M.initial("box"),"low",1));assert.throws(()=>M.displayCells(M.scene("box",M.initial("box")),3));
 assert.ok(!/localStorage|sessionStorage|fetch\(/.test(readFileSync(new URL("../guide/volume-experiment.js",import.meta.url),"utf8")));
});
