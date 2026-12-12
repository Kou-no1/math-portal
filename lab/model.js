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
 const topics=["fractions","clock","area","place","angle","ratio","column","numberline","volume","net","relation","graphs"];
 const workshop=(function workshopFactory(){
 const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
 const key=(x,y)=>x+","+y;
 const order=(a,b)=>a[1]-b[1]||a[0]-b[0];
 function normalise(cells){
  const x0=Math.min(...cells.map(c=>c[0])),y0=Math.min(...cells.map(c=>c[1]));
  return cells.map(([x,y])=>[x-x0,y-y0]).sort(order);
 }
 function canonical(cells){
  if(!cells.length)return "";
  const all=[];
  for(let mirror=0;mirror<2;mirror++)for(let r=0;r<4;r++){
   const points=cells.map(([x,y])=>{if(mirror)x=-x;for(let i=0;i<r;i++)[x,y]=[-y,x];return [x,y]});
   all.push(normalise(points).map(p=>p.join(",")).join(";"));
  }
  return all.sort()[0];
 }
 function hexominoes(){
  let map=new Map([["0,0",[[0,0]]]]);
  for(let n=2;n<=6;n++){
   const next=new Map();
   for(const cells of map.values()){
    const seen=new Set(cells.map(p=>key(...p)));
    for(const [x,y] of cells)for(const [dx,dy] of dirs){
     const a=x+dx,b=y+dy;if(seen.has(key(a,b)))continue;
     const k=canonical([...cells,[a,b]]);
     if(!next.has(k))next.set(k,k.split(";").map(s=>s.split(",").map(Number)));
    }
   }
   map=next;
  }
  return [...map.values()].sort((a,b)=>canonical(a).localeCompare(canonical(b)));
 }
 const add=(a,b)=>a.map((v,i)=>v+b[i]);
 const mul=(a,s)=>a.map(v=>v*s);
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 function tree(cells){
  if(!Array.isArray(cells)||cells.length!==6||cells.some(c=>!Array.isArray(c)||c.length!==2||!c.every(Number.isInteger)))return {ok:false,reason:"正方形を6枚えらぼう。"};
  const map=new Map(cells.map((p,i)=>[key(...p),i]));
  if(map.size!==6)return {ok:false,reason:"正方形が重なっています。"};
  const adjacency=cells.map(([x,y])=>dirs.map(([dx,dy])=>({dx,dy,i:map.get(key(x+dx,y+dy))})).filter(e=>e.i!==undefined));
  const seen=new Set([0]),queue=[0],links=[];
  for(let q=0;q<queue.length;q++)for(const e of adjacency[queue[q]])if(!seen.has(e.i)){seen.add(e.i);queue.push(e.i);links.push({parent:queue[q],child:e.i,dx:e.dx,dy:e.dy})}
  if(seen.size!==6)return {ok:false,reason:"6枚が辺と辺でつながるようにしよう。"};
  if(adjacency.reduce((s,a)=>s+a.length,0)!==10)return {ok:false,reason:"正方形が輪のようにつながっています。"};
  return {ok:true,links};
 }
 function frames(cells,t){
  const tr=tree(cells);if(!tr.ok||!Number.isFinite(t)||t<0||t>1)throw RangeError("invalid hinge tree or fraction");
  const cos=Math.cos(t*Math.PI/2),sin=Math.sin(t*Math.PI/2);
  const result=[{c:[0,0,0],u:[1,0,0],v:[0,1,0],n:[0,0,1]}];
  for(const {parent,child,dx,dy} of tr.links){
   const p=result[parent];let u=p.u,v=p.v,c;
   if(dx){u=add(mul(p.u,cos),mul(p.n,dx*sin));c=add(add(p.c,mul(p.u,dx/2)),mul(u,dx/2))}
   else{v=add(mul(p.v,cos),mul(p.n,dy*sin));c=add(add(p.c,mul(p.v,dy/2)),mul(v,dy/2))}
   result[child]={c,u,v,n:cross(u,v)};
  }
  return result;
 }
 const rounded=v=>v.map(x=>Math.round(x*1e8)/1e8);
 function vertices(f){return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>add(add(f.c,mul(f.u,s/2)),mul(f.v,t/2)))}
 function checkNet(cells){
  const tr=tree(cells);if(!tr.ok)return {valid:false,reason:tr.reason};
  const f=frames(cells,1);
  if(new Set(f.map(p=>rounded(p.n).join(","))).size!==6)return {valid:false,reason:"折ると面が同じ向きに重なります。"};
  const counts=new Map();
  for(const p of f)for(const v of vertices(p)){const k=rounded(v).join(",");counts.set(k,(counts.get(k)||0)+1)}
  if(counts.size!==8||[...counts.values()].some(n=>n!==3))return {valid:false,reason:"折っても6面が立方体の形に合いません。"};
  return {valid:true,reason:"6枚が重ならず、立方体の6面になります。"};
 }
 const all=hexominoes(),nets=all.filter(c=>checkNet(c).valid),invalidNets=all.filter(c=>!checkNet(c).valid);
 const fittingInvalidNets=invalidNets.filter(c=>c.every(([x,y])=>x>=0&&y>=0&&x<5&&y<5));
 const netQuestions=Array.from({length:10},(_,i)=>i%2===0?{cells:nets[(i/2)*2],valid:true}:{cells:fittingInvalidNets[Math.floor(i/2)*3],valid:false});
 function foldFaces(cells,t){
  if(!checkNet(cells).valid)return [];
  const project=([x,y,z])=>[x*0.87-y*0.62,(x*0.38+y*0.54-z*0.95)];
  return frames(cells,t).map((f,i)=>({i,points:vertices(f).map(project),depth:f.c[0]*0.589+f.c[1]*0.8265+f.c[2]*0.7054})).sort((a,b)=>a.depth-b.depth);
 }
 const directConstants=[1,2,3,4,5],inverseConstants=[12,24,36,48,60];
 function functionValue(kind,k,x){
  if(!["direct","inverse"].includes(kind)||!(kind==="direct"?directConstants:inverseConstants).includes(k)||!Number.isFinite(x)||x<(kind==="direct"?0:1)||x>6)throw RangeError("invalid relation");
  return kind==="direct"?k*x:k/x;
 }
 const relationQuestions=[["direct",2,4],["inverse",12,3],["direct",3,5],["inverse",24,6],["direct",5,6],["inverse",36,4],["direct",1,3],["inverse",48,2],["direct",4,2],["inverse",60,5]];
 const graphQuestions=[
 {kind:"bar",values:[5,9,12,7,10],ask:"value",i:2},{kind:"line",values:[4,8,6,10,12],ask:"value",i:4},
 {kind:"bar",values:[11,6,14,8,9],ask:"difference",i:2,j:1},{kind:"line",values:[6,9,5,12,8],ask:"increase",i:3,j:2},
 {kind:"bar",values:[3,8,5,13,7],ask:"max"},{kind:"line",values:[15,12,10,8,6],ask:"decrease",i:4,j:0},
 {kind:"bar",values:[10,2,15,7,12],ask:"value",i:1},{kind:"line",values:[5,5,9,9,14],ask:"increase",i:2,j:1},
 {kind:"bar",values:[0,9,12,18,6],ask:"min"},{kind:"line",values:[8,10,13,11,16],ask:"difference",i:4,j:0}
 ];
 const days=["月","火","水","木","金"];
 function graphAnswer(q){
  const v=q.values;
  if(!Array.isArray(v)||v.length!==5||v.some(x=>!Number.isInteger(x)||x<0||x>20))throw RangeError("invalid graph");
  switch(q.ask){case "value":return v[q.i];case "max":return Math.max(...v);case "min":return Math.min(...v);case "difference":return Math.abs(v[q.i]-v[q.j]);case "increase":return v[q.i]-v[q.j];case "decrease":return v[q.j]-v[q.i];default:throw RangeError("invalid question")}
 }
 function graphPrompt(q){
  const day=i=>days[i]+"よう日";
  switch(q.ask){case "value":return day(q.i)+"は何冊？";case "max":return "いちばん多い日は何冊？";case "min":return "いちばん少ない日は何冊？";case "difference":return day(q.i)+"と"+day(q.j)+"の差は何冊？";case "increase":return day(q.j)+"から"+day(q.i)+"までに何冊増えた？";case "decrease":return day(q.j)+"から"+day(q.i)+"までに何冊減った？";default:throw RangeError("invalid question")}
 }
 return {canonical,hexominoes,nets,invalidNets,netQuestions,checkNet,frames,vertices,foldFaces,directConstants,inverseConstants,functionValue,relationQuestions,graphQuestions,graphAnswer,graphPrompt,days};
})();
 const advanced=(function advancedFactory(){
 const int=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 function columnMath(a,b,op){
  if(!int(a,0,999)||!int(b,0,999)||!["add","sub"].includes(op)||(op==="add"?a+b>999:b>a))throw RangeError("invalid column arithmetic");
  const result=op==="add"?a+b:a-b,width=Math.max(String(a).length,String(b).length,String(result).length);
  const steps=[];let incoming=0;
  for(let pos=0;pos<width;pos++){
   const top=Math.floor(a/10**pos)%10,bottom=Math.floor(b/10**pos)%10;
   const raw=op==="add"?top+bottom+incoming:top-bottom-incoming;
   const outgoing=op==="add"?(raw>=10?1:0):(raw<0?1:0);
   const digit=op==="add"?raw-outgoing*10:raw+outgoing*10;
   steps.push({pos,top,bottom,incoming,outgoing,raw,digit});
   incoming=outgoing;
  }
  return {a,b,op,result,width,steps};
 }
 function validateColumn(a,b,op){try{columnMath(a,b,op);return true}catch{return false}}
 const columnExamples=[[278,145,"add"],[58,67,"add"],[407,286,"sub"],[500,268,"sub"],[99,1,"add"],[300,1,"sub"]];
 const columnQuestions=[[38,47,"add"],[156,278,"add"],[92,56,"sub"],[500,268,"sub"],[99,1,"add"],[407,286,"sub"],[235,764,"add"],[300,1,"sub"],[78,78,"sub"],[506,49,"add"]];
 const denominators=[2,4,5,10];
 function lineInfo(n,d){
  if(!denominators.includes(d)||!int(n,0,2*d))throw RangeError("invalid number line");
  const hundredths=n*100/d;
  return {n,d,hundredths,decimal:String(hundredths/100),position:n/(2*d)};
 }
 function lineChange(n,d,delta){lineInfo(n,d);if(![-1,1].includes(delta))throw RangeError("invalid line movement");return Math.min(2*d,Math.max(0,n+delta))}
 function lineDenominator(n,d,next){lineInfo(n,d);if(!denominators.includes(next))throw RangeError("invalid denominator");return Math.round(n*next/d)}
 function parseHundredths(s){
  const v=String(s).normalize("NFKC").trim();
  if(!/^(?:[0-2](?:\.\d{1,4})?|\.\d{1,4})$/.test(v))return null;
  const [whole,frac=""]=v.split(".");
  if(/[^0]/.test(frac.slice(2)))return null;
  const result=Number(whole||"0")*100+Number(frac.slice(0,2).padEnd(2,"0"));
  return int(result,0,200)?result:null;
 }
 const lineQuestions=[[1,2],[3,4],[2,5],[7,10],[5,4],[7,5],[11,10],[4,2],[0,5],[1,4]];
 function volumeInfo(w,d,h,layers=h){
  if(![w,d,h].every(n=>int(n,1,6))||!int(layers,1,h))throw RangeError("invalid cuboid");
  return {w,d,h,layers,bottom:w*d,total:w*d*h,visible:w*d*layers};
 }
 function volumeChange(value,delta){if(!int(value,1,6)||![-1,1].includes(delta))throw RangeError("invalid volume change");return Math.min(6,Math.max(1,value+delta))}
 function cubeFaces(w,d,h){
  volumeInfo(w,d,h);
  const point=(x,y,z)=>[(x-y)*16,(x+y)*8-z*16];
  const face=(type,...vertices)=>({type,points:vertices.map(v=>point(...v))});
  const faces=[];
  for(let z=0;z<h;z++){
   for(let x=0;x<w;x++)faces.push(face("front",[x,d,z],[x+1,d,z],[x+1,d,z+1],[x,d,z+1]));
   for(let y=0;y<d;y++)faces.push(face("right",[w,y,z],[w,y+1,z],[w,y+1,z+1],[w,y,z+1]));
  }
  for(let x=0;x<w;x++)for(let y=0;y<d;y++)faces.push(face("top",[x,y,h],[x+1,y,h],[x+1,y+1,h],[x,y+1,h]));
  return {faces,viewBox:[-d*16-10,-h*16-10,(w+d)*16+20,(w+d)*8+h*16+20]};
 }
 const volumeQuestions=[[2,3,2],[3,4,2],[1,5,3],[4,4,4],[2,6,3],[5,3,4],[6,2,6],[1,1,6],[5,5,2],[6,6,6]];
 return {columnMath,validateColumn,columnExamples,columnQuestions,denominators,lineInfo,lineChange,lineDenominator,parseHundredths,lineQuestions,volumeInfo,volumeChange,cubeFaces,volumeQuestions};
})();
 const extra=(function extraFactory(){
 const int=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
 function placeParts(value){
  if(!int(value,0,999))throw RangeError("place value outside 0–999");
  return {hundreds:Math.floor(value/100),tens:Math.floor(value/10)%10,ones:value%10};
 }
 function placeChange(value,delta){
  placeParts(value);
  if(![-100,-10,-1,1,10,100].includes(delta))throw RangeError("invalid increment");
  return int(value+delta,0,999)?value+delta:value;
 }
 function angleSet(value,delta){
  if(!int(value,0,180)||![-10,-5,-1,1,5,10].includes(delta))throw RangeError("invalid angle");
  return int(value+delta,0,180)?value+delta:value;
 }
 function anglePoint(angle,r=120){
  if(!int(angle,0,180)||!Number.isFinite(r)||r<=0)throw RangeError("invalid angle");
  const a=angle*Math.PI/180;
  return {x:160+r*Math.cos(a),y:162-r*Math.sin(a)};
 }
 function percentInfo(base,pct){
  if(!int(base,20,200)||base%20!==0||!int(pct,0,100)||pct%5!==0)throw RangeError("invalid percentage");
  return {base,pct,amount:base*pct/100,decimal:pct/100};
 }
 function ratioChange(base,pct,key,delta){
  percentInfo(base,pct);
  if(key==="base"&&[-20,20].includes(delta)){const next=base+delta;return int(next,20,200)?{base:next,pct}:{base,pct}}
  if(key==="pct"&&[-5,5].includes(delta)){const next=pct+delta;return int(next,0,100)?{base,pct:next}:{base,pct}}
  throw RangeError("invalid percent change");
 }
 const placeQuestions=[12,35,107,240,506,370,999,90,803,0];
 const angleQuestions=[30,90,45,120,60,135,15,180,75,150];
 const ratioQuestions=[[100,25],[40,50],[80,75],[60,10],[120,20],[200,35],[20,95],[160,0],[140,100],[180,65]];
 return {placeParts,placeChange,angleSet,anglePoint,percentInfo,ratioChange,placeQuestions,angleQuestions,ratioQuestions};
})();
 function topicFromHash(hash){const k=String(hash||"").replace(/^#/,"");return topics.includes(k)?k:"fractions"}
 function parseAnswer(value){const s=String(value).normalize("NFKC").trim();return /^\d{1,3}$/.test(s)?Number(s):null}
 return {...workshop,...advanced,...extra,validFraction,fractionCompare,fractionSet,fractionHint,wrapMinutes,clockParts,area,areaSet,fractionQuestions,clockQuestions,areaQuestions,topicFromHash,parseAnswer};
});
