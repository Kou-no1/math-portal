(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./model.js"));else root.MathSolidThinking=factory(root.MathAdmissions)})(globalThis,function(M){
"use strict";
const version="V1",topics=[
{id:"stacks",title:"積み木の見えない部分",desc:"高さの表・上からの見え方・層で個数を考える。",base:"../lab/#volume",review:"./?topic=painted-cube#exam"},
{id:"three-views",title:"三面図から積み方を考える",desc:"上・正面・右側からの見え方に合う立体をつくる。最小と最大も考える。",base:"../ability/#S08",review:"./?topic=painted-cube#exam"},
{id:"cross-holes",title:"交差する2つの穴",desc:"穴の重なりと、穴のある層の面積を考える。",base:"../lab/#volume",review:"./?topic=tunnel-volume#exam"},
{id:"sections",title:"水平・垂直の断面",desc:"階段状の立体を切る位置と方向で断面を考える。",base:"../lab/#volume",review:"./?topic=prism-cut#exam"}
],ranges=["small","large"],supports=["guide","predict"],rangeLabels={small:"小さい立体",large:"大きい立体"},axes=["z","x","y"],axisNames={z:"水平（高さ）",x:"縦（左右方向）",y:"縦（前後方向）"},views=["iso","top","front","right"];
const key=(x,y,z)=>x+","+y+","+z,field=(id,label,answer,unit)=>({id,label,answer:String(answer),unit}),sum=a=>a.reduce((n,x)=>n+x,0),max=a=>Math.max(...a);
const matrix=(w,h,f)=>Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>f(x,y)));
function validateHeights(h){return Array.isArray(h)&&h.length>0&&h.length<=8&&Array.isArray(h[0])&&h[0].length>0&&h[0].length<=8&&h.every(r=>Array.isArray(r)&&r.length===h[0].length&&r.every(n=>Number.isInteger(n)&&n>=0&&n<=8))}
function fromHeights(h){if(!validateHeights(h))throw RangeError("heights");const out=[];for(let y=0;y<h.length;y++)for(let x=0;x<h[0].length;x++)for(let z=0;z<h[y][x];z++)out.push([x,y,z]);return out}
function cellSet(cells){return new Set(cells.map(c=>key(...c)))}
function dimensions(q){return {x:q.W,y:q.D,z:q.H}}
function limit(q,axis){if(!axes.includes(axis))throw RangeError("axis");return dimensions(q)[axis]}
function slice(q,cells,axis,index){if(!axes.includes(axis)||!Number.isInteger(index)||index<0||index>=limit(q,axis))throw RangeError("slice");const s=cellSet(cells);let w,h,has;
 if(axis==="z"){w=q.W;h=q.D;has=(u,v)=>s.has(key(u,v,index))}
 else if(axis==="x"){w=q.D;h=q.H;has=(u,v)=>s.has(key(index,u,q.H-1-v))}
 else{w=q.W;h=q.H;has=(u,v)=>s.has(key(u,index,q.H-1-v))}
 const rows=matrix(w,h,(u,v)=>has(u,v)?1:0);return {axis,index,rows,w,h,count:sum(rows.flat()),cells:cells.filter(c=>c[{x:0,y:1,z:2}[axis]]===index)}
}
function projection(q,cells,view){const s=cellSet(cells);let w,h,hit;if(view==="top"){w=q.W;h=q.D;hit=(u,v)=>Array.from({length:q.H},(_,z)=>z).some(z=>s.has(key(u,v,z)))}else if(view==="front"){w=q.W;h=q.H;hit=(u,v)=>Array.from({length:q.D},(_,y)=>y).some(y=>s.has(key(u,y,q.H-1-v)))}else if(view==="right"){w=q.D;h=q.H;hit=(u,v)=>Array.from({length:q.W},(_,x)=>x).some(x=>s.has(key(x,u,q.H-1-v)))}else throw RangeError("view");return {view,w,h,rows:matrix(w,h,(u,v)=>hit(u,v)?1:0)}}
function clues(h){if(!validateHeights(h))throw RangeError("heights");return {foot:h.map(r=>r.map(n=>n>0?1:0)),front:h[0].map((_,x)=>max(h.map(r=>r[x]))),right:h.map(r=>max(r))}}
function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function compatible(q,h){if(q.topic!=="three-views"||!validateHeights(h)||h.length!==q.D||h[0].length!==q.W)return false;const c=clues(h);return same(c.foot,q.clues.foot)&&same(c.front,q.clues.front)&&same(c.right,q.clues.right)}
function initial(q){if(q.topic!=="three-views")return null;return q.clues.foot.map(r=>[...r])}
function changeHeight(q,h,x,y,delta){if(q.topic!=="three-views"||!validateHeights(h)||h.length!==q.D||h[0].length!==q.W||!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=q.W||y>=q.D||![-1,1].includes(delta)||!q.clues.foot[y][x])return h;const n=Math.min(q.H,Math.max(1,h[y][x]+delta));return h.map((r,j)=>r.map((v,i)=>i===x&&j===y?n:v))}
function clueProjection(q,view){if(q.topic!=="three-views")throw RangeError("clues");const c=q.clues;if(view==="top")return {view,w:q.W,h:q.D,rows:c.foot.map(r=>[...r])};const heights=view==="front"?c.front:view==="right"?c.right:null;if(!heights)throw RangeError("view");return {view,w:heights.length,h:q.H,rows:matrix(heights.length,q.H,(x,y)=>heights[x]>q.H-1-y?1:0)}}
function extremes(q){if(q.topic!=="three-views")throw RangeError("extremes");const c=q.clues,minGrid=c.foot.map((r,y)=>r.map((v,x)=>v?(x===y?c.right[y]:1):0)),maxGrid=c.foot.map((r,y)=>r.map((v,x)=>v?Math.min(c.front[x],c.right[y]):0));if(!compatible(q,minGrid)||!compatible(q,maxGrid))throw Error("witness");const lower=sum(c.foot.flat())+sum(c.right.map(n=>Math.max(0,n-1)));if(sum(minGrid.flat())!==lower)throw Error("lower bound");return {min:lower,max:sum(maxGrid.flat()),minGrid,maxGrid}}
function rotated(c,q,r){const [x,y,z]=c;if(!Number.isInteger(r)||r<0||r>3)throw RangeError("rotation");return r===0?[x,y,z]:r===1?[q.D-1-y,x,z]:r===2?[q.W-1-x,q.D-1-y,z]:[y,q.W-1-x,z]}
function rotatedDims(q,r){return r%2?{W:q.D,D:q.W,H:q.H}:{W:q.W,D:q.D,H:q.H}}
function faces(q,cells,r=0){const list=cells.map(c=>rotated(c,q,r)),s=cellSet(list),out=[];
 for(const [x,y,z] of list){for(const [face,n,verts] of [
 ["top",[x,y,z+1],[[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]]],
 ["x",[x+1,y,z],[[x+1,y,z],[x+1,y+1,z],[x+1,y+1,z+1],[x+1,y,z+1]]],
 ["y",[x,y+1,z],[[x,y+1,z],[x+1,y+1,z],[x+1,y+1,z+1],[x,y+1,z+1]]]
 ])if(!s.has(key(...n)))out.push({face,cell:[x,y,z],verts,depth:sum(verts.flat())/4})}
 return out.sort((a,b)=>a.depth-b.depth||a.face.localeCompare(b.face))
}
const omissions=[[],[[2,0]],[[0,2]],[[1,2]],[[2,1]],[[2,0],[0,2]],[[2,1],[1,2]],[[0,2],[2,1]],[[1,0],[1,2]],[[2,0],[1,0],[2,1]]];
function make(topic,range,index){
 if(!topics.some(t=>t.id===topic)||!ranges.includes(range)||!Number.isSafeInteger(index)||index<0)throw RangeError("solid condition");
 const i=index%10,big=range==="large",q={id:version+":"+topic+":"+range+":"+i,topic,range,index:i};let cells,fields,steps,hint,prompt,known,defaultSlice;
 if(topic==="stacks"){
  const W=big?4:3,D=3,H=big?5:3,heights=matrix(W,D,(x,y)=>(i+x*2+y*3+x*y)% (H+1));heights[0][0]=H;heights[D-1][W-1]=1+(i%H);const z=1+i%(H-1);
  Object.assign(q,{W,D,H,heights});cells=fromHeights(heights);const total=cells.length,above=heights.flat().filter(n=>n>0).length,hidden=total-above,layer=slice(q,cells,"z",z).count;
  prompt="1辺1cmの立方体を、すき間なく下から積みました。上から見た各場所の数字は、その場所に積んだ個数（高さ）です。0は積み木なし。全体の個数、真上から見える個数、真上から見えない個数、下から"+(z+1)+"段目の個数を求めよう。";
  known=[["横の場所",W+"列"],["前後の場所",D+"列"],["調べる段",String(z+1)+"段目"]];
  fields=[field("total","積み木の合計",total,"個"),field("visible","真上から見える積み木",above,"個"),field("hidden","真上から見えない積み木",hidden,"個"),field("layer","下から"+(z+1)+"段目の積み木",layer,"個")];
  hint="高さの数字を足すと全体。真上からは0でない場所ごとに1個だけ見えます。調べる段以上の高さがある場所を数えよう。";
  steps=["各列の高さをすべて足す："+heights.map(r=>"("+r.join("＋")+")").join("＋")+"＝"+total+"個。","真上から見えるのは、0でない場所の数："+above+"個。","見えない積み木："+total+"−"+above+"＝"+hidden+"個。","下から"+(z+1)+"段目は、高さが"+(z+1)+"以上の場所が"+layer+"か所。","検算：下からの段ごとの個数 "+Array.from({length:H},(_,j)=>slice(q,cells,"z",j).count).join("＋")+"＝"+total+"個。"];
  defaultSlice={axis:"z",index:z};
 }else if(topic==="three-views"){
  const W=3,D=3,H=big?4:3,diagonal=[H,Math.max(2,H-(i%2)),1+i%(H)],h=matrix(W,D,(x,y)=>x===y?diagonal[y]:omissions[i].some(([xx,yy])=>xx===x&&yy===y)?0:1);
  Object.assign(q,{W,D,H,clues:clues(h)});const ex=extremes(q);cells=null;
  prompt="1辺1cmの積み木を、各場所で下からすき間なく積みます。上・正面・右側からの3つの図をすべて満たす立体を1つつくろう。また、条件を満たす積み木の最小個数と最大個数を考えよう。積み方が1つに決まるとは限りません。";
  known=[["横",W+"列"],["前後",D+"列"],["高さの上限",H+"段"]];
  fields=[field("min","条件を満たす最小個数",ex.min,"個"),field("max","条件を満たす最大個数",ex.max,"個")];
  hint="上から見て積み木がある場所は最低1個。正面・右側からの高さは、その方向に並ぶ列の最大の高さです。最大は2方向の上限の小さい方。最小では各前後の列の最高点をどこに置くか考えよう。";
  const occupied=sum(q.clues.foot.flat()),extra=sum(q.clues.right.map(n=>n-1));
  steps=["上からの図で積み木がある場所は"+occupied+"か所。最低でも各場所に1個ずつ必要です。","右側からの各前後の列の高さは"+q.clues.right.join("、")+"段。最低1個に加え、各列で"+q.clues.right.map(n=>n-1).join("、")+"個分は必ず必要なので、合計"+occupied+"＋"+extra+"＝"+ex.min+"個以上。","最小例では、この必要な高さを対角線上の場所に置くと正面と右側の両方の条件を満たす。したがって"+ex.min+"個が可能。","最大は各場所を、正面からの高さと右側からの高さの小さい方まで積む。上から0の場所には積まない。合計"+ex.max+"個。","2つの例が3面図と一致するので、下限・上限に実際に達することができます。"];
  defaultSlice={axis:"z",index:0};q.extremes=ex;
 }else if(topic==="cross-holes"){
  const W=(big?6:4)+i%2,D=(big?5:4)+Math.floor(i/2)%2,H=(big?5:4)+Math.floor(i/4)%2,a=1+i%2,b=1+Math.floor(i/2)%2,c=1+Math.floor(i/3)%2,x0=1,y0=1,z0=1;
  Object.assign(q,{W,D,H,a,b,c,x0,y0,z0});
  cells=[];for(let x=0;x<W;x++)for(let y=0;y<D;y++)for(let z=0;z<H;z++){const inZ=z>=z0&&z<z0+c,A=inZ&&y>=y0&&y<y0+b,B=inZ&&x>=x0&&x<x0+a;if(!A&&!B)cells.push([x,y,z])}
  const full=W*D*H,A=W*b*c,B=D*a*c,overlap=a*b*c,removed=A+B-overlap,left=cells.length,layer=slice(q,cells,"z",z0).count;
  prompt="1辺1cmの小立方体でできた横"+W+"cm、奥行き"+D+"cm、高さ"+H+"cmの直方体から、2方向に貫通する穴を取り除きます。穴Aは左右へ貫通（奥行き幅"+b+"cm）、穴Bは前後へ貫通（横幅"+a+"cm）。どちらも底から1cm上を下端とし、高さ"+c+"cm、Aは前から1cm、Bは左から1cmの位置から始まります。交差部分と残りの体積、穴のある層の水平断面積を求めよう。";
  known=[["横×奥行き×高さ",W+"×"+D+"×"+H+"cm"],["穴Aの奥行き幅",b+"cm"],["穴Bの横幅",a+"cm"],["共通の高さ",c+"cm"]];
  fields=[field("overlap","2つの穴の共通部分の体積",overlap,"cm³"),field("removed","取り除いた体積の合計",removed,"cm³"),field("remaining","残った立体の体積",left,"cm³"),field("section","穴のある層の水平断面積",layer,"cm²")];
  hint="穴AとBの重なりは横a×奥行きb×高さcの直方体です。取り除いた量を2回数えないようにします。";
  steps=["全体："+W+"×"+D+"×"+H+"＝"+full+"cm³。","穴A："+W+"×"+b+"×"+c+"＝"+A+"cm³。穴B："+D+"×"+a+"×"+c+"＝"+B+"cm³。","共通部分："+a+"×"+b+"×"+c+"＝"+overlap+"cm³。","取り除いた合計："+A+"＋"+B+"−"+overlap+"＝"+removed+"cm³。残り："+full+"−"+removed+"＝"+left+"cm³。","穴のある層は"+W+"×"+D+"−("+W+"×"+b+"＋"+D+"×"+a+"−"+a+"×"+b+")＝"+layer+"cm²。","検算：穴のない層は"+(H-c)+"段、穴のある層は"+c+"段。"+(W*D)+"×"+(H-c)+"＋"+layer+"×"+c+"＝"+left+"cm³。"];
  defaultSlice={axis:"z",index:z0};
 }else{
  const W=big?5:4,D=big?4:3,H=big?5:4,heights=matrix(W,D,(x,y)=>Math.max(0,H-Math.floor((x+y+i%3)/2)-(i%2&&x===W-1?1:0)));heights[0][0]=H;const z=1+i%(H-1),xi=1+Math.floor(i/2)%(W-1),yi=i%D;
  Object.assign(q,{W,D,H,heights});cells=fromHeights(heights);
  const a=slice(q,cells,"z",z).count,axis=i%2?"x":"y",cut=axis==="x"?xi:yi,b=slice(q,cells,axis,cut).count,total=cells.length;
  const verticalLabel=axis==="x"?"左から"+(cut+1)+"列目の中央":"前から"+(cut+1)+"列目の中央";
  prompt="1辺1cmの立方体を高さの表の通りに下から積んだ階段状の立体です。各小立方体の中央を通る平面で切ったときに現れる断面を考えます。下から"+(z+1)+"段目の中央を水平に切った断面、"+verticalLabel+"を通る垂直な断面の面積、全体の体積を求めよう。";
  known=[["水平な切断","下から"+(z+1)+"段目の中央"],["垂直な切断",verticalLabel],["小立方体","1辺1cm"]];
  fields=[field("horizontal","水平断面の面積",a,"cm²"),field("vertical","指定した垂直断面の面積",b,"cm²"),field("volume","立体全体の体積",total,"cm³")];
  const arr=axis==="x"?heights.map(r=>r[cut]):heights[cut];
  hint="断面は切断面に現れる1cm四方の正方形を数えます。水平ならその段以上の高さの場所、垂直なら指定した1列の高さを足そう。";
  steps=["水平断面では高さ"+(z+1)+"以上の場所が"+a+"か所なので"+a+"cm²。","垂直断面は指定列の高さを足す："+arr.join("＋")+"＝"+b+"cm²。","全体は全場所の高さの合計："+total+"cm³。","検算：水平の各層の個数 "+Array.from({length:H},(_,j)=>slice(q,cells,"z",j).count).join("＋")+"＝"+total+"cm³。"];
  defaultSlice={axis:"z",index:z};q.secondSlice={axis,index:cut};
 }
 return {...q,cells,fields,steps,hint,prompt,known:known.map(([label,value])=>({label,value})),defaultSlice};
}
function evaluate(q,answers,h){const fields=q.fields.map(f=>{const raw=String(answers[f.id]??"").trim(),valid=!raw||!!M.parseAnswer(raw);return {id:f.id,answered:!!raw,valid,correct:!!raw&&valid&&M.correct(raw,f.answer)}});return {construction:q.topic==="three-views"?compatible(q,h):null,fields,numericCorrect:fields.filter(f=>f.correct).length,numericTotal:fields.length}}
return {version,topics,ranges,supports,rangeLabels,axes,axisNames,views,make,fromHeights,clues,compatible,initial,changeHeight,clueProjection,extremes,slice,projection,faces,rotated,rotatedDims,limit,evaluate,nextIndex:i=>(i+1)%10};
});
