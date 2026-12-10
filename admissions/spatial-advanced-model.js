(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./model.js"),require("../lab/model.js"));else root.MathSpatialAdvanced=factory(root.MathAdmissions,root.MathLabModel)})(globalThis,function(M,Lab){
"use strict";
const version="V2",topics=[
{id:"corner-cut",title:"斜め切断・断面の形",desc:"切る位置を変えると三角形・六角形が現れる。",kind:"cut",count:10},
{id:"vertical-cut",title:"斜めの垂直切断・体積",desc:"切断面と上から見た図を結びつけて体積を考える。",kind:"cut",count:10},
{id:"net-opposite",title:"展開図・向かい合う面",desc:"6枚の面を折ったとき、反対側になる面を予想する。",kind:"net",count:66},
{id:"net-corner",title:"展開図・同じ頂点に集まる面",desc:"印を付けた角に集まる残り2面を予想する。",kind:"net",count:264}
],ranges=["small","large"],supports=["guide","predict"],rangeLabels={small:"小さい数",large:"大きい数"},letters=["A","B","C","D","E","F"],cornerNames=["左上","右上","右下","左下"];
const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>Math.hypot(...a),unit=a=>a.map(v=>v/norm(a)),round=a=>Math.round(a*1e8)/1e8,pointKey=a=>a.map(round).join(","),field=(id,label,answer,unit="")=>({id,label,answer:String(answer),unit});
const corners=L=>Array.from({length:8},(_,i)=>[i&1?L:0,i&2?L:0,i&4?L:0]);
const edges=L=>{const p=corners(L),out=[];for(let i=0;i<8;i++)for(const k of [1,2,4])if(!(i&k))out.push([p[i],p[i|k]]);return out};
function section(L,normal,t){
 if(!Number.isFinite(L)||L<=0||!Array.isArray(normal)||normal.length!==3||!normal.every(Number.isFinite)||norm(normal)===0||!Number.isFinite(t))throw RangeError("plane");
 const values=corners(L).map(p=>dot(p,normal)),low=Math.min(...values),high=Math.max(...values);if(!(t>low&&t<high))throw RangeError("noninterior plane");
 const map=new Map();for(const [a,b] of edges(L)){const u=dot(a,normal)-t,v=dot(b,normal)-t;
  if(Math.abs(u)<1e-8)map.set(pointKey(a),a);if(Math.abs(v)<1e-8)map.set(pointKey(b),b);
  if(u*v<0){const r=u/(u-v),p=a.map((x,i)=>x+r*(b[i]-x));map.set(pointKey(p),p)}
 }
 const vertices=[...map.values()],center=vertices[0].map((_,i)=>vertices.reduce((n,p)=>n+p[i],0)/vertices.length),n=unit(normal),u=unit(cross(n,Math.abs(n[2])>.9?[1,0,0]:[0,0,1])),v=cross(n,u),to2=p=>[dot(sub(p,center),u),dot(sub(p,center),v)];
 vertices.sort((a,b)=>{const p=to2(a),q=to2(b);return Math.atan2(p[1],p[0])-Math.atan2(q[1],q[0])});
 const planar=vertices.map(to2),area=Math.abs(planar.reduce((n,p,i)=>{const q=planar[(i+1)%planar.length];return n+p[0]*q[1]-p[1]*q[0]},0))/2,sideLengths=vertices.map((p,i)=>norm(sub(p,vertices[(i+1)%vertices.length]))),cubeVertices=vertices.filter(p=>p.every(v=>Math.abs(v)<1e-8||Math.abs(v-L)<1e-8)).length;
 return {vertices,planar,area,sideLengths,cubeVertices};
}
function cutOffset(q,step){if(q.kind!=="cut"||!Number.isInteger(step)||step<1||step>q.maxStep)throw RangeError("cut position");return q.L*step/q.divisor}
function cutScene(q,step=q.step){return section(q.L,q.normal,cutOffset(q,step))}
function volume(q,step=q.step){if(q.topic!=="vertical-cut")throw RangeError("volume type");const L=q.L,t=cutOffset(q,step),triangle=t<=L?t:2*L-t,v=triangle*triangle*L/2,full=L**3;return t<=L?{origin:v,other:full-v,full}:{origin:full-v,other:v,full}}
function make(topic,range,index){
 const meta=topics.find(t=>t.id===topic);if(!meta||!Number.isSafeInteger(index)||index<0||!ranges.includes(range))throw RangeError("spatial condition");const i=index%meta.count;
 if(meta.kind==="cut"){
  const q={id:version+":"+topic+":"+range+":"+i,topic,kind:"cut",range,index:i,count:10,L:(topic==="corner-cut"?4:6)*(1+i%3)*(range==="large"?2:1),normal:topic==="corner-cut"?[1,1,1]:[1,1,0],divisor:topic==="corner-cut"?4:6,step:i+1,maxStep:11};
  q.t=cutOffset(q,q.step);const d=cutScene(q);
  const base="1辺"+q.L+"cmの立方体があります。左手前の下の頂点をOとし、Oから右・奥・上への距離をx・y・z（cm）で表します。";
  if(topic==="corner-cut"){q.prompt=base+" x＋y＋z＝"+q.t+" となる点を通る平面で切ります。断面の頂点は何個？ また、そのうち元の立方体の頂点と一致するものは何個？";q.fields=[field("vertices","断面の頂点の個数",d.vertices.length,"個"),field("original","元の立方体の頂点と一致する個数",d.cubeVertices,"個")];q.hint="切断面が立方体の辺と出会う点を、重複なく数えよう。切断面が頂点を通る場合は同じ点を1回だけ数えます。";q.steps=["平面にある点は3方向の距離の和が"+q.t+"cm。各辺の端でこの和を比べ、切断面と出会う点を調べる。","断面の頂点は"+d.vertices.map(p=>"("+p.map(round).join(", ")+")").join("、")+"。","異なる点は"+d.vertices.length+"個、うち元の頂点と一致するものは"+d.cubeVertices+"個。","この切断面は"+(d.vertices.length===3?"三角形（3辺が等しい）":"六角形。切る位置によって辺の長さが変わり、いつも正六角形とは限らない")+"。"];}
  else{const v=volume(q);q.prompt=base+" x＋y＝"+q.t+" となる点を通る垂直な平面で切ります。断面の頂点の個数、Oを含む側の立体と反対側の立体の体積を求めよう。";q.fields=[field("vertices","断面の頂点の個数",d.vertices.length,"個"),field("origin","Oを含む側の体積",v.origin,"cm³"),field("other","反対側の体積",v.other,"cm³")];const tri=q.t<=q.L?q.t:2*q.L-q.t,small=tri*tri*q.L/2;q.hint="真上から見ると切断面は斜めの線です。片方の底面は直角二等辺三角形になります。面積×高さで体積を求めよう。";q.steps=["真上の正方形で、x＋y＝"+q.t+" の線を考える。"+(q.t<=q.L?"O側":"Oと反対側")+"にできる直角二等辺三角形の直角をはさむ辺は"+tri+"cm。","その底面積："+tri+"×"+tri+"÷2＝"+tri*tri/2+"cm²。","三角柱の体積："+tri*tri/2+"×"+q.L+"＝"+small+"cm³。","立方体全体："+q.L+"×"+q.L+"×"+q.L+"＝"+v.full+"cm³。O側は"+v.origin+"cm³、反対側は"+v.other+"cm³。","断面は縦の長さが"+q.L+"cmの長方形なので、頂点は4個。体積の合計は"+(v.origin+v.other)+"cm³。"];}
  return q;
 }
 const four=topic==="net-corner"?4:1,netIndex=Math.floor(i/(6*four)),anchor=Math.floor(i/four)%6,corner=i%four,cells=Lab.nets[netIndex].map(p=>[...p]),frames=Lab.frames(cells,1),vertices=frames.map(Lab.vertices),target=topic==="net-opposite"?frames.map((f,j)=>dot(f.n,frames[anchor].n)<-.999999?j:-1).filter(j=>j!==-1):vertices.map((vs,j)=>j!==anchor&&vs.some(p=>pointKey(p)===pointKey(vertices[anchor][corner]))?j:-1).filter(j=>j!==-1);
 if(target.length!==(topic==="net-opposite"?1:2))throw Error("folded relation");
 const q={id:version+":"+topic+":"+i,topic,kind:"net",index:i,count:meta.count,netIndex,anchor,corner,cells,answer:target.map(j=>letters[j]),selectionCount:target.length};
 if(topic==="net-opposite"){q.prompt="この展開図を折って立方体にします。面"+letters[anchor]+"の向かい側になる面はどれですか。1面選ぼう。";q.hint="向かい合う面は辺も頂点も共有しません。基準の面を一つ決め、周りの面を90°ずつ折ってみよう。";q.steps=["面"+letters[anchor]+"を基準に折り上げる。","向きが正反対の面は"+q.answer[0]+"。","完成した立方体の回転で、2面が反対側にあることを確かめよう。"];}
 else{q.prompt="この展開図を折って立方体にします。面"+letters[anchor]+"の"+cornerNames[corner]+"の角（印の角）と同じ頂点に集まる、残り2面を選ぼう。";q.hint="立方体の1つの頂点には3面が集まります。印の角を動かさず、その角につながる辺を順にたどろう。";q.steps=["印は面"+letters[anchor]+"の"+cornerNames[corner]+"の角。","折り上げたとき、その頂点に集まる残り2面は"+q.answer.join("と")+"。","3面はそれぞれ辺を共有し、同じ1つの頂点に集まる。完成図を回転して確かめよう。"];}
 return q;
}
function fold(q,stage){if(q.kind!=="net"||!Number.isInteger(stage)||stage<0||stage>4)throw RangeError("fold stage");const f=Lab.frames(q.cells,stage/4);return {faces:f.map((a,i)=>({id:letters[i],verts:Lab.vertices(a),center:a.c,normal:a.n})),mark:q.topic==="net-corner"?Lab.vertices(f[q.anchor])[q.corner]:null}}
function evaluate(q,answers){if(q.kind==="net"){const selected=[...new Set(Array.isArray(answers)?answers:[])].filter(x=>letters.includes(x)&&x!==letters[q.anchor]).sort(),expected=[...q.answer].sort();return {correct:selected.length===expected.length&&selected.every((v,i)=>v===expected[i]),selected,expected,complete:selected.length===q.selectionCount}}
 const fields=q.fields.map(f=>{const raw=String(answers[f.id]??"").trim(),valid=!raw||!!M.parseAnswer(raw);return {id:f.id,answered:!!raw,valid,correct:!!raw&&valid&&M.correct(raw,f.answer)}});return {fields,numericCorrect:fields.filter(f=>f.correct).length,numericTotal:fields.length}}
return {version,topics,ranges,supports,rangeLabels,letters,cornerNames,corners,edges,section,cutOffset,cutScene,volume,make,fold,evaluate,nextIndex:q=>(q.index+1)%q.count};
});
