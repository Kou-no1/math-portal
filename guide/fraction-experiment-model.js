(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathFractionExperiment=m})(globalThis,function(){
"use strict";
const version="FE1",topics=[{id:"same",title:"大きさを 変えない"},{id:"common",title:"通分して くらべる"},{id:"add",title:"通分して たす"}],factors=[2,3,4],denominators=[2,3,4,5,6];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function fraction(raw){if(!raw||!denominators.includes(raw.d)||!Number.isInteger(raw.n)||raw.n<0||raw.n>raw.d)throw RangeError("fraction");return {n:raw.n,d:raw.d}}
function config(raw){if(!raw||!topics.some(t=>t.id===raw.topic)||!factors.includes(raw.factor))throw RangeError("config");return {topic:raw.topic,a:fraction(raw.a),b:fraction(raw.b),factor:raw.factor}}
function initial(topic="same"){return config({topic,a:topic==="same"?{n:2,d:4}:{n:2,d:3},b:{n:3,d:4},factor:2})}
function change(raw,side,field,delta){const q=config(raw);if(!["a","b"].includes(side)||!["n","d"].includes(field)||![-1,1].includes(delta))throw RangeError("change");const f=q[side];if(field==="d"){f.d=Math.max(2,Math.min(6,f.d+delta));f.n=Math.min(f.n,f.d)}else f.n=Math.max(0,Math.min(f.d,f.n+delta));return config(q)}
function paint(raw,side,n){const q=config(raw);if(!["a","b"].includes(side))throw RangeError("side");q[side].n=n;return config(q)}
function reduced(f){const g=gcd(f.n,f.d);return {n:f.n/g,d:f.d/g}}
function expand(f,k){return {n:f.n*k,d:f.d*k}}
function scene(raw){const q=config(raw),{a,b,factor}=q;
 if(q.topic==="same"){const expanded=expand(a,factor),simple=reduced(expanded);return {q,expanded,simple,divisor:gcd(expanded.n,expanded.d)}}
 const common=a.d*b.d/gcd(a.d,b.d),ka=common/a.d,kb=common/b.d,left=expand(a,ka),right=expand(b,kb),sum={n:left.n+right.n,d:common};
 return {q,common,ka,kb,left,right,comparison:Math.sign(left.n-right.n),sum,simple:reduced(sum)}
}
function units(f){if(!f||!Number.isInteger(f.n)||!Number.isInteger(f.d)||f.d<1||f.d>30||f.n<0||f.n>2*f.d)throw RangeError("units");return Array.from({length:f.n>f.d?2:1},(_,u)=>Array.from({length:f.d},(_,i)=>u*f.d+i<f.n))}
function display(f){return f.d===1?String(f.n):f.n+"/"+f.d}
return {version,topics,factors,denominators,gcd,config,initial,change,paint,scene,units,display};
});
