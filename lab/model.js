(function(root,factory){const model=factory();if(typeof module==='object'&&module.exports)module.exports=model;else root.MathLabModel=model;})(globalThis,function labModelFactory(){
 const int=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
 const validFraction=(n,d)=>int(d,2,12)&&int(n,0,d);
 const fractionCompare=(a,b)=>{if(!validFraction(a.n,a.d)||!validFraction(b.n,b.d))throw RangeError("Invalid fraction");return Math.sign(a.n*b.d-b.n*a.d)};
 const fractionSet=(f,key,delta)=>{
  if(!validFraction(f.n,f.d)||![-1,1].includes(delta)||!["n","d"].includes(key))throw RangeError("Invalid fraction change");
  if(key==="d"){const d=Math.min(12,Math.max(2,f.d+delta));return {n:Math.min(f.n,d),d}}
  return {n:Math.min(f.d,Math.max(0,f.n+delta)),d:f.d};
 };
 const wrapMinutes=n=>{if(!Number.isInteger(n))throw RangeError("Invalid minutes");return ((n%720)+720)%720};
 function clockParts(minutes){
  const t=wrapMinutes(minutes),h=Math.floor(t/60),m=t%60;
  return {minutes:t,hour:h||12,minute:m,hourAngle:(h*30+m/2),minuteAngle:m*6,label:(h||12)+"時"+String(m).padStart(2,"0")+"分"};
 }
 const area=(w,h)=>{if(!int(w,1,10)||!int(h,1,10))throw RangeError("Invalid side");return w*h};
 const areaSet=(v,delta)=>{if(!int(v,1,10)||![-1,1].includes(delta))throw RangeError("Invalid side change");return Math.min(10,Math.max(1,v+delta))};
 function gcd(a,b){while(b){const r=a%b;a=b;b=r}return a||1}
 function fractionHint(a,b){
  const sign=fractionCompare(a,b),common=a.d*b.d/gcd(a.d,b.d);
  return {sign,denominator:common,left:a.n*(common/a.d),right:b.n*(common/b.d)};
 }
 const fractionQuestions=[
  {a:{n:1,d:2},b:{n:2,d:4}},{a:{n:2,d:3},b:{n:3,d:4}},{a:{n:3,d:5},b:{n:1,d:2}},
  {a:{n:1,d:4},b:{n:1,d:3}},{a:{n:3,d:6},b:{n:4,d:8}},{a:{n:5,d:6},b:{n:2,d:3}},
  {a:{n:3,d:4},b:{n:6,d:8}},{a:{n:4,d:5},b:{n:7,d:10}},{a:{n:2,d:8},b:{n:1,d:2}},{a:{n:5,d:12},b:{n:1,d:3}}
 ];
 const clockQuestions=[180,210,425,715,65,535,275,1,359,505];
 const areaQuestions=[[3,4],[2,7],[6,5],[1,8],[9,3],[4,4],[7,6],[10,2],[8,9],[10,10]];
 const topics=["fractions","clock","area"];
 function topicFromHash(hash){const k=String(hash||"").replace(/^#/,"");return topics.includes(k)?k:"fractions"}
 function parseAnswer(value){const s=String(value).normalize("NFKC").trim();return /^\d{1,3}$/.test(s)?Number(s):null}
 return {validFraction,fractionCompare,fractionSet,fractionHint,wrapMinutes,clockParts,area,areaSet,fractionQuestions,clockQuestions,areaQuestions,topicFromHash,parseAnswer};
});
