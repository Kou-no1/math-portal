(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathWaterExperiment=m})(globalThis,function(){
"use strict";
const version="WE1",topics=[{id:"fill",title:"水を 注ぐ",icon:"↓"},{id:"sink",title:"立体を 沈める",icon:"▣"}],validTopic=t=>topics.some(x=>x.id===t),parseTopic=t=>validTopic(t)?t:"fill";
function fields(topic,q){
 if(!validTopic(topic))throw RangeError("topic");
 return [["w","横（内のり）",4,8,1,"cm"],["d","奥行き（内のり）",4,8,1,"cm"],["h","容器の高さ（内のり）",4,8,1,"cm"],...(topic==="fill"?[["amount","注ぐ 水",0,600,20,"mL"]]:[["start","はじめの 水位",3,q.h,1,"cm"],["block","立体の高さ",1,3,1,"cm"]])]
}
function config(topic,q){
 if(!q||typeof q!=="object")throw RangeError("configuration");
 const out={};
 for(const [k,,min,max,step] of fields(topic,q)){
  const v=q[k];if(!Number.isInteger(v)||v<min||v>max||(v-min)%step!==0)throw RangeError(k);out[k]=v
 }
 return out
}
function initial(topic){return config(topic,topic==="fill"?{w:4,d:5,h:6,amount:80}:{w:4,d:5,h:6,start:3,block:2})}
function change(topic,raw,k,delta){
 const q=config(topic,raw),f=fields(topic,q).find(x=>x[0]===k);if(!f||![-1,1].includes(delta))throw RangeError("change");
 q[k]=Math.max(f[2],Math.min(f[3],q[k]+delta*f[4]));
 if(topic==="sink"&&q.start>q.h)q.start=q.h;
 return config(topic,q)
}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function exact(n,d){
 if(!Number.isSafeInteger(n)||n<0||!Number.isSafeInteger(d)||d<=0)throw RangeError("fraction");
 if(n%d===0)return String(n/d);
 const g=gcd(n,d),a=n/g,b=d/g;let v=b;
 while(v%2===0)v/=2;while(v%5===0)v/=5;
 if(v===1)return String(a/b);
 const whole=Math.floor(a/b),rest=a%b;
 return (whole?whole+"と":"")+rest+"/"+b
}
function scene(topic,raw){
 const q=config(topic,raw),base=q.w*q.d,capacity=base*q.h,waterBefore=topic==="fill"?0:base*q.start,added=topic==="fill"?q.amount:0,displacement=topic==="sink"?4*q.block:0;
 const available=waterBefore+added,occupiedBeforeSpill=available+displacement,spill=Math.max(0,occupiedBeforeSpill-capacity),waterAfter=available-spill,occupied=waterAfter+displacement,level=occupied/base,levelExact=exact(occupied,base);
 const riseNumerator=occupied-waterBefore, riseExact=exact(riseNumerator,base);
 return {topic,q,base,capacity,waterBefore,added,displacement,available,occupiedBeforeSpill,spill,waterAfter,occupied,level,levelExact,riseExact,initialLevel:topic==="fill"?0:q.start}
}
return {version,topics,parseTopic,fields,config,initial,change,exact,scene};
});
