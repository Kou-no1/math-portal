(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathRatioExperiment=m})(globalThis,function(){
"use strict";
const version="RE1",topics=[{id:"amount",title:"くらべる量を 固定"},{id:"rate",title:"割合を 固定"},{id:"split",title:"比で 分ける"}],bases=[40,50,80,100,200],rates=[0,25,50,75,100,125,150,175,200],amounts=Array.from({length:21},(_,i)=>i*10),parts=Array.from({length:8},(_,i)=>i+1),units=Array.from({length:10},(_,i)=>(i+1)*5);
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
function fields(topic){if(topic==="amount")return {base:bases,amount:amounts};if(topic==="rate")return {base:bases,pct:rates};if(topic==="split")return {a:parts,b:parts,unit:units};throw RangeError("topic")}
function config(raw){if(!raw)throw RangeError("configuration");const out={topic:raw.topic};for(const [k,list] of Object.entries(fields(raw.topic))){if(!list.includes(raw[k]))throw RangeError(k);out[k]=raw[k]}return out}
function initial(topic="amount"){return config(topic==="amount"?{topic,base:100,amount:60}:topic==="rate"?{topic,base:80,pct:75}:{topic,a:2,b:3,unit:20})}
function change(raw,k,delta){const q=config(raw),f=fields(q.topic)[k];if(!f||![-1,1].includes(delta))throw RangeError("change");q[k]=f[Math.max(0,Math.min(f.length-1,f.indexOf(q[k])+delta))];return config(q)}
function decimal(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw RangeError("decimal");const g=gcd(n,d),a=n/g,b=d/g;let rem=b;while(rem%2===0)rem/=2;while(rem%5===0)rem/=5;if(rem!==1)throw RangeError("nonfinite decimal");return String(a/b)}
function scene(raw){
 const q=config(raw);
 if(q.topic==="split"){
  const left=q.a*q.unit,right=q.b*q.unit,total=left+right,g=gcd(q.a,q.b);
  return {q,left,right,total,partCount:q.a+q.b,reduced:[q.a/g,q.b/g],ratio:[q.a,q.b],cells:Array.from({length:q.a+q.b},(_,i)=>i<q.a?"a":"b")}
 }
 const amount2=q.topic==="amount"?q.amount*2:q.base*q.pct/50,base2=q.base*2;
 if(!Number.isInteger(amount2))throw Error("noninteger half unit");
 const g=gcd(amount2,base2),pct=decimal(amount2*100,base2),rate=decimal(amount2,base2);
 return {q,base:q.base,amount:amount2/2,pct,rate,ratio:[amount2/g,base2/g],base2,amount2,domain:q.topic==="amount"?200:400}
}
return {version,topics,bases,rates,amounts,parts,units,fields,config,initial,change,scene,decimal};
});
