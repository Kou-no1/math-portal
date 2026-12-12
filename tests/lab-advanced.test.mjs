import test from "node:test";
import assert from "node:assert/strict";
import M from "../lab/model.js";
test("column arithmetic digits reconstruct results and carry/borrow chains",()=>{
 const check=(a,b,op)=>{const m=M.columnMath(a,b,op);assert.equal(m.result,op==="add"?a+b:a-b);assert.equal(m.steps.reduce((s,x)=>s+x.digit*10**x.pos,0),m.result);assert.equal(m.steps.at(-1).outgoing,0);for(let i=0;i<m.steps.length;i++){const s=m.steps[i];assert.equal(s.incoming,i?m.steps[i-1].outgoing:0);assert.ok(s.digit>=0&&s.digit<=9);assert.equal(s.digit,op==="add"?s.raw-s.outgoing*10:s.raw+s.outgoing*10)}};
 for(let a=0;a<100;a++)for(let b=0;b<100;b++){check(a,b,"add");if(a>=b)check(a,b,"sub")}
 for(let a=0;a<1000;a++){const b=(a*137+49)%1000;if(a+b<=999)check(a,b,"add");check(Math.max(a,b),Math.min(a,b),"sub")}
 assert.deepEqual(M.columnMath(500,268,"sub").steps.map(s=>s.outgoing),[1,1,0]);assert.deepEqual(M.columnMath(99,1,"add").steps.map(s=>s.outgoing),[1,1,0]);
 assert.equal(M.validateColumn(999,999,"add"),false);assert.equal(M.validateColumn(2,3,"sub"),false);
 for(const q of M.columnQuestions)check(...q);assert.equal(M.columnQuestions.length,10)
});
test("number line exact hundredths, positions and denominator changes",()=>{
 for(const d of M.denominators)for(let n=0;n<=2*d;n++){const v=M.lineInfo(n,d);assert.equal(v.hundredths*d,n*100);assert.equal(v.position,n/(2*d));assert.equal(M.parseHundredths(v.decimal),v.hundredths);for(const next of M.denominators){const m=M.lineDenominator(n,d,next);assert.ok(m>=0&&m<=next*2);assert.ok(Math.abs(m/next-n/d)<=1/(2*next)+1e-12)}}
 for(const [s,w] of [["０．５０",50],[".5",50],["1.2500",125],["2.00",200],["2.01",null],["0.333",null],["",null],["-1",null],["1e0",null]])assert.equal(M.parseHundredths(s),w);
 for(const [n,d] of M.lineQuestions)assert.ok(Number.isInteger(M.lineInfo(n,d).hundredths));assert.equal(M.lineQuestions.length,10)
});
test("volume and exposed faces for all cuboid dimensions and layer counts",()=>{
 for(let w=1;w<=6;w++)for(let d=1;d<=6;d++)for(let h=1;h<=6;h++){const v=M.volumeInfo(w,d,h);assert.equal(v.total,w*d*h);for(let l=1;l<=h;l++){const x=M.volumeInfo(w,d,h,l),f=M.cubeFaces(w,d,l);assert.equal(x.visible,w*d*l);assert.equal(f.faces.length,w*d+w*l+d*l);for(const p of f.faces){assert.equal(p.points.length,4);for(const [x,y] of p.points)assert.ok(x>=f.viewBox[0]&&x<=f.viewBox[0]+f.viewBox[2]&&y>=f.viewBox[1]&&y<=f.viewBox[1]+f.viewBox[3])}}}
 assert.equal(M.volumeInfo(6,6,6).total,216);assert.throws(()=>M.volumeInfo(0,1,1),RangeError);assert.equal(M.volumeQuestions.length,10)
});
