import test from "node:test";
import assert from "node:assert/strict";
import M from "../lab/model.js";
test("all proper fractions and zero/one with denominators 2–12 compare exactly; common denominators preserve value",()=>{
 for(let d=2;d<=12;d++)for(let n=0;n<=d;n++)for(let e=2;e<=12;e++)for(let m=0;m<=e;m++){
 const a={n,d},b={n:m,d:e},h=M.fractionHint(a,b);
 assert.equal(M.fractionCompare(a,b),Math.sign(n*e-m*d));assert.equal(h.left*d,n*h.denominator);assert.equal(h.right*e,m*h.denominator);assert.equal(h.sign,Math.sign(h.left-h.right));
 }
});
test("fraction controls never leave the valid interval",()=>{for(let d=2;d<=12;d++)for(let n=0;n<=d;n++)for(const k of ["n","d"])for(const step of [-1,1]){const f=M.fractionSet({n,d},k,step);assert.ok(M.validFraction(f.n,f.d))}});
test("clock angles for each minute and 12-hour wrapping",()=>{for(let t=-720;t<=1440;t++){const p=M.clockParts(t),v=((t%720)+720)%720;assert.equal(p.hourAngle,v/2);assert.equal(p.minuteAngle,v%60*6);assert.equal(p.hour,Math.floor(v/60)||12);assert.equal(p.minute,v%60)}assert.equal(M.clockParts(720).label,"12時00分")});
test("every permitted rectangle has w*h unit squares",()=>{for(let w=1;w<=10;w++)for(let h=1;h<=10;h++)assert.equal(M.area(w,h),w*h);assert.equal(M.areaSet(1,-1),1);assert.equal(M.areaSet(10,1),10);assert.throws(()=>M.area(0,1),RangeError)});
test("original quiz banks contain ten valid questions per module",()=>{assert.equal(M.fractionQuestions.length,10);assert.equal(M.clockQuestions.length,10);assert.equal(M.areaQuestions.length,10);for(const q of M.fractionQuestions){assert.ok(M.validFraction(q.a.n,q.a.d));assert.ok(M.validFraction(q.b.n,q.b.d))}for(const t of M.clockQuestions)assert.equal(M.wrapMinutes(t),t);for(const [w,h] of M.areaQuestions)assert.ok(M.area(w,h)>0)});
test("numeric answer normalization and invalid route fallback",()=>{assert.equal(M.parseAnswer(" １２ "),12);for(const s of ["","-1","2.5","abc"])assert.equal(M.parseAnswer(s),null);assert.equal(M.topicFromHash("#area"),"area");assert.equal(M.topicFromHash("#unknown"),"fractions")});
