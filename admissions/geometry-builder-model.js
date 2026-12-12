(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./model.js"));else root.MathGeometryBuilder=factory(root.MathAdmissions)})(globalThis,function(M){
"use strict";
const version="G1",topics=[
{id:"l-three",title:"L字形を3つの長方形に分ける",desc:"補助線を2本引き、重なりなく分割する。",review:"./?topic=auxiliary#exam",base:"../ability/#G04"},
{id:"same-height",title:"三角形を3つに分ける",desc:"同じ高さと底辺の比を使う。",review:"./?topic=area-ratio#exam",base:"../foundation/#triangle-area"},
{id:"parallel-bands",title:"平行線を2本引いて相似を見つける",desc:"対応する長さと、三角形の面積の差を考える。",review:"./?topic=similarity#exam",base:"./?topic=similarity-area#exam"},
{id:"trapezoid-diagonals",title:"台形の対角線から面積を求める",desc:"上下の相似と共通の高さを組み合わせる。",review:"./?topic=trapezoid-cross#exam",base:"./?topic=area-ratio#exam"}
],ranges=["small","large"],supports=["guide","independent"],rangeLabels={small:"小さい数",large:"大きい数"};
const point=(id,x,y)=>({id,x,y}),edge=(a,b)=>[a,b].sort().join("-"),field=(id,label,answer,unit="cm²")=>({id,label,answer:String(answer),unit}),region=(label,vertices,area)=>({label,vertices,area});
function make(topic,range,index){
 if(!topics.some(t=>t.id===topic)||!ranges.includes(range)||!Number.isSafeInteger(index)||index<0)throw RangeError("geometry condition");
 const i=index%10,s=range==="large"?2:1;let points,boundary,outline,required,fields,regions,prompt,hint,steps,values,solutionPoints=[];
 if(topic==="l-three"){
  const w=(3+i%4)*s,t=(2+Math.floor(i/4))*s,r=(4+i%3)*s,h=(3+i)*s,W=w+r,H=t+h;
  points=[point("A",0,0),point("B",w,0),point("C",w,t),point("D",W,t),point("E",W,H),point("F",0,H),point("G",0,t),point("J",w,H)];
  boundary=["A","B","C","D","E","J","F","G"];outline=["A","B","C","D","E","F"];
  required=[edge("C","G"),edge("C","J")];
  const a=w*t,b=w*h,c=r*h,total=a+b+c;
  fields=[field("upper","上の長方形 ABCG",a),field("lowerLeft","左下の長方形 GCJF",b),field("lowerRight","右下の長方形 CDEJ",c),field("total","L字形全体の面積",total)];
  regions=[region("上",["A","B","C","G"],a),region("左下",["G","C","J","F"],b),region("右下",["C","D","E","J"],c)];
  prompt="図のL字形はすべての角が直角です。全体の横は"+W+"cm、縦は"+H+"cm、上の横辺ABは"+w+"cm、右の縦辺DEは"+h+"cmです。へこんだ角Cから横と縦に補助線を引き、3つの長方形に分けて面積を求めよう。";
  hint="角Cから左の辺の点G、下の辺の点Jに線を引くと、重ならない3つの長方形になります。";
  steps=["上の高さ："+H+"−"+h+"＝"+t+"cm、右下の横："+W+"−"+w+"＝"+r+"cm。","上："+w+"×"+t+"＝"+a+"cm²、左下："+w+"×"+h+"＝"+b+"cm²、右下："+r+"×"+h+"＝"+c+"cm²。","3つを足す："+a+"＋"+b+"＋"+c+"＝"+total+"cm²。","検算：全体の長方形"+W+"×"+H+"から欠けた部分"+r+"×"+t+"を引いても"+total+"cm²。"];
  values={W,H,w,t,r,h};
 }else if(topic==="same-height"){
  const p=(2+i%4)*s,q=(3+i%3)*s,r=(2+Math.floor(i/3))*s,W=p+q+r,H=2*(3+i)*s;
  points=[point("A",W*.4,0),point("B",0,H),point("C",W,H),point("D",p,H),point("E",p+q,H)];
  boundary=["A","B","D","E","C"];outline=["A","B","C"];required=[edge("A","D"),edge("A","E")];
  const a=p*H/2,b=q*H/2,c=r*H/2,total=W*H/2;
  fields=[field("left","△ABDの面積",a),field("middle","△ADEの面積",b),field("right","△AECの面積",c),field("total","△ABC全体の面積",total)];
  regions=[region("左",["A","B","D"],a),region("中央",["A","D","E"],b),region("右",["A","E","C"],c)];
  prompt="三角形ABCの底辺BC上に、B、D、E、Cの順に点があります。BD＝"+p+"cm、DE＝"+q+"cm、EC＝"+r+"cm、AからBCへの高さは"+H+"cmです。頂点Aから底辺の2つの途中の点へ補助線を引き、3つの三角形の面積を求めよう。";
  hint="AとD、AとEを結ぶと、3つの三角形は高さが共通になります。底辺の長さだけが違います。";
  steps=["3つの三角形の高さはすべて"+H+"cm。","面積は底辺×高さ÷2。左"+p+"×"+H+"÷2＝"+a+"、中央"+q+"×"+H+"÷2＝"+b+"、右"+r+"×"+H+"÷2＝"+c+"（cm²）。","全体："+a+"＋"+b+"＋"+c+"＝"+total+"cm²。","検算：BC＝"+W+"cmだから、"+W+"×"+H+"÷2＝"+total+"cm²。"];
  values={p,q,r,W,H};
 }else if(topic==="parallel-bands"){
  const k=(2+i%3)*s,m=(2+Math.floor(i/3))*s,H=6*k,W=6*m,n1=1+i%2,n2=n1+2+i%2,h1=k*n1,h2=k*n2,d1=m*n1,d2=m*n2;
  points=[point("A",0,0),point("B",0,H),point("C",W,H),point("D",0,h1),point("E",d1,h1),point("F",0,h2),point("G",d2,h2)];
  boundary=["A","D","F","B","C","G","E"];outline=["A","B","C"];required=[edge("D","E"),edge("F","G")];
  const a=h1*d1/2,b=h2*d2/2,middle=b-a,total=H*W/2;
  fields=[field("short","DEの長さ",d1,"cm"),field("long","FGの長さ",d2,"cm"),field("band","2本の平行線にはさまれた四角形DEGFの面積",middle)];
  regions=[region("上",["A","D","E"],a),region("中央",["D","E","G","F"],middle),region("下",["F","G","C","B"],total-b)];
  prompt="直角三角形ABC（∠ABC＝90°）の辺AB上にD、F、辺AC上にE、Gがあります。AB＝"+H+"cm、BC＝"+W+"cm、AD＝"+h1+"cm、AF＝"+h2+"cm。D、FからBCに平行な線をそれぞれ辺ACまで引き、その交点をE、Gとします。2本の線を引き、長さと中央の四角形の面積を求めよう。";
  hint="DとE、FとGを結ぶとBCに平行になります。△ADE・△AFG・△ABCは相似。中央は大きい方の小三角形から上の小三角形を引きます。";
  steps=["△ADEと△ABCは相似。DE＝"+W+"×"+h1+"÷"+H+"＝"+d1+"cm。","同じようにFG＝"+W+"×"+h2+"÷"+H+"＝"+d2+"cm。","△ADE："+d1+"×"+h1+"÷2＝"+a+"cm²。△AFG："+d2+"×"+h2+"÷2＝"+b+"cm²。","中央の面積："+b+"−"+a+"＝"+middle+"cm²。","検算：台形DEGFの平行な辺は"+d1+"と"+d2+"cm、高さは"+(h2-h1)+"cm。("+d1+"＋"+d2+")×"+(h2-h1)+"÷2＝"+middle+"cm²。"];
  values={k,m,H,W,h1,h2,d1,d2};
 }else{
  const p=2+i%4,q=p+2+Math.floor(i/4),k=1+i%3,AB=3*p*s,DC=3*q*s,H=2*(p+q)*k*s,x=(DC-AB)/2;
  points=[point("A",x,0),point("B",x+AB,0),point("C",DC,H),point("D",0,H)];
  boundary=["A","B","C","D"];outline=[...boundary];required=[edge("A","C"),edge("B","D")];
  const topH=H*p/(p+q),bottomH=H-topH,a=AB*topH/2,b=DC*bottomH/2,c=DC*topH/2,total=(AB+DC)*H/2;
  solutionPoints=[point("O",DC/2,topH)];
  fields=[field("top","△ABOの面積",a),field("side","△AODの面積",c),field("bottom","△CDOの面積",b),field("total","台形ABCD全体の面積",total)];
  regions=[region("上",["A","B","O"],a),region("左",["A","O","D"],c),region("下",["D","O","C"],b),region("右",["B","C","O"],c)];
  prompt="台形ABCDでABとDCは平行、AB＝"+AB+"cm、DC＝"+DC+"cm、高さは"+H+"cmです。2本の対角線を引き、その交点をOとします。4つの三角形の関係を使い、指定された面積を求めよう。";
  hint="向かい合う頂点AとC、BとDを結びます。上下の三角形の相似比はAB：DC。隣の三角形では高さを共通にする底辺を探そう。";
  steps=["△ABOと△CDOは相似。高さの比も"+p+"："+q+"。","上の高さ："+H+"×"+p+"÷"+(p+q)+"＝"+topH+"cm、下は"+bottomH+"cm。","上："+AB+"×"+topH+"÷2＝"+a+"cm²、下："+DC+"×"+bottomH+"÷2＝"+b+"cm²。","△ABOと△AODはBO、DOを底辺にすると高さが共通。BO：DO＝"+p+"："+q+"なので左は"+a+"×"+q+"÷"+p+"＝"+c+"cm²。右も"+c+"cm²。","全体："+a+"＋"+b+"＋2×"+c+"＝"+total+"cm²。検算：("+AB+"＋"+DC+")×"+H+"÷2＝"+total+"cm²。"];
  values={p,q,k,AB,DC,H,topH,bottomH};
 }
 const byId=Object.fromEntries(points.map(p=>[p.id,p]));
 function onSegment(p,a,b){const cross=(p.x-a.x)*(b.y-a.y)-(p.y-a.y)*(b.x-a.x);return Math.abs(cross)<1e-8&&p.x>=Math.min(a.x,b.x)-1e-8&&p.x<=Math.max(a.x,b.x)+1e-8&&p.y>=Math.min(a.y,b.y)-1e-8&&p.y<=Math.max(a.y,b.y)+1e-8}
 const blocked=[];
 for(let a=0;a<points.length;a++)for(let b=a+1;b<points.length;b++){const x=points[a],y=points[b];if(outline.some((id,n)=>{const u=byId[id],v=byId[outline[(n+1)%outline.length]];return onSegment(x,u,v)&&onSegment(y,u,v)}))blocked.push(edge(x.id,y.id))}
 const known=topic==="l-three"?[["全体の横",values.W],["全体の縦",values.H],["AB",values.w],["DE",values.h]]:topic==="same-height"?[["BD",values.p],["DE",values.q],["EC",values.r],["AからBCへの高さ",values.H]]:topic==="parallel-bands"?[["AB",values.H],["BC",values.W],["AD",values.h1],["AF",values.h2]]:[["AB",values.AB],["DC",values.DC],["台形の高さ",values.H]];
 return {id:version+":"+topic+":"+range+":"+i,topic,range,index:i,points,boundary,outline,required,blocked,fields,regions,prompt,hint,steps,values,solutionPoints,known:known.map(([label,value])=>({label,value,unit:"cm"}))};
}
function addLine(q,lines,a,b){if(a===b||!q.points.some(p=>p.id===a)||!q.points.some(p=>p.id===b))return {lines:[...lines],status:"invalid"};const id=edge(a,b);if(q.blocked.includes(id))return {lines:[...lines],status:"boundary"};if(lines.includes(id))return {lines:[...lines],status:"duplicate"};if(lines.length>=6)return {lines:[...lines],status:"limit"};return {lines:[...lines,id],status:"added"}}
function evaluate(q,lines,answers){const missing=q.required.filter(x=>!lines.includes(x)),extra=lines.filter(x=>!q.required.includes(x));const fields=q.fields.map(f=>{const raw=String(answers[f.id]??"").trim(),valid=!raw||!!M.parseAnswer(raw);return {id:f.id,answered:!!raw,valid,correct:!!raw&&valid&&M.correct(raw,f.answer)}});return {construction:!missing.length&&!extra.length,missing,extra,fields,numericCorrect:fields.filter(f=>f.correct).length,numericTotal:fields.length}}
// Coordinates and radius are in CSS screen pixels, independent of the SVG viewBox.
function nearestPoint(points,x,y,radius=22){
 if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(radius)||radius<=0)return null;
 const limit=radius*radius;let closest=null,best=limit,tie=false;
 for(const p of points){const d=(p.x-x)**2+(p.y-y)**2;if(!Number.isFinite(d)||d>limit)continue;
  if(closest===null||d<best-1e-6){closest=p.id;best=d;tie=false}
  else if(Math.abs(d-best)<=1e-6)tie=true;
 }
 return tie?null:closest;
}
function nextIndex(index){return (index+1)%10}
return {version,topics,ranges,supports,rangeLabels,make,edge,addLine,evaluate,nearestPoint,nextIndex};
});
