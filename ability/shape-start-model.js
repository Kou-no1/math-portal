(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathShapeStart=m})(globalThis,function(){
"use strict";
const version="SF1",topics=[
{id:"position",title:"おなじ ばしょ",sample:"●",description:"同じマスを見つけよう",hint:"上から何ばん目、左から何ばん目かな？",ability:"S03"},
{id:"path",title:"やじるし みち",sample:"→",description:"矢印のとおりに進もう",hint:"1つの矢印で1マス。順番にたどろう。",ability:"S04"},
{id:"turn",title:"くるっと まわす",sample:"↻",description:"回した形を見つけよう",hint:"形の出っぱりがどちらを向くか考えよう。",ability:"G02"},
{id:"mirror",title:"かがみの かたち",sample:"⇄",description:"折り目の向こうの形",hint:"折り目から同じ距離にあるマスを探そう。",ability:"G08"},
{id:"connect",title:"てんを つなぐ",sample:"●—●",description:"お手本と同じ線を引こう",hint:"線の両はしの点を見つけてね。",ability:"G14"},
{id:"copy",title:"かたちを うつす",sample:"▦",description:"同じマスをぬろう",hint:"上から1行ずつ、ぬったマスをくらべよう。",ability:"G03"},
{id:"parts",title:"パーツで つくる",sample:"▥＋▦",description:"2つのパーツを合わせよう",hint:"お手本の中におさまり、重ならないパーツを探そう。",ability:"G05"},
{id:"view",title:"どんなふうに 見える？",sample:"▣",description:"積み木を横から見よう",hint:"手前と奥の積み木は重なるよ。列ごとに一番高いところを見よう。",ability:"S07"}
],levels=[1,2],directions={right:[1,0],left:[-1,0],down:[0,1],up:[0,-1]},arrows={right:"→",left:"←",down:"↓",up:"↑"},directionNames={right:"右",left:"左",down:"下",up:"上"},ops=["same","cw","half","ccw","flipX","flipY","diag","anti"];
const valid=(p,n)=>Array.isArray(p)&&p.length===2&&p.every(x=>Number.isInteger(x)&&x>=0&&x<n);
const key=ps=>ps.map(p=>p.join(",")).sort().join(";");
function transform(ps,n,op){if(!ops.includes(op)||!ps.every(p=>valid(p,n)))throw RangeError("shape transform");return ps.map(([x,y])=>{const m=n-1;switch(op){case "same":return [x,y];case "cw":return [m-y,x];case "half":return [m-x,m-y];case "ccw":return [y,m-x];case "flipX":return [m-x,y];case "flipY":return [x,m-y];case "diag":return [y,x];case "anti":return [m-y,m-x]}})}
function trace(start,steps,n){if(!valid(start,n))throw RangeError("path start");const out=[[...start]];for(const d of steps){const delta=directions[d];if(!delta)throw RangeError("direction");const p=out.at(-1).map((x,i)=>x+delta[i]);if(!valid(p,n))throw RangeError("path outside");out.push(p)}return out}
function connected(ps){const set=new Set(ps.map(p=>p.join(","))),seen=new Set(),todo=[ps[0]];while(todo.length){const p=todo.pop(),k=p.join(",");if(seen.has(k))continue;seen.add(k);for(const d of Object.values(directions)){const t=p.map((x,i)=>x+d[i]);if(set.has(t.join(","))&&!seen.has(t.join(",")))todo.push(t)}}return seen.size===ps.length}
// Choose 8 genuinely distinct asymmetric connected silhouettes from the 3×3 inner board.
const shapes=[],orbitSeen=new Set();for(let mask=1;mask<512&&shapes.length<8;mask++){const cells=Array.from({length:9},(_,i)=>i).filter(i=>mask&(1<<i)).map(i=>[1+i%3,1+Math.floor(i/3)]);if(cells.length<4||cells.length>6||!connected(cells))continue;const variants=ops.map(op=>key(transform(cells,5,op)));if(new Set(variants).size!==8)continue;const canonical=variants.slice().sort()[0];if(orbitSeen.has(canonical))continue;orbitSeen.add(canonical);shapes.push(cells)}
if(shapes.length!==8)throw Error("insufficient visual forms");
const positions1=[[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2]],positions2=[[0,4],[4,0],[2,1],[3,3],[1,2],[4,3],[2,4],[0,1]];
const paths1=[[[0,1],["right"]],[[2,1],["left"]],[[1,0],["down"]],[[1,2],["up"]],[[0,2],["right"]],[[2,0],["left"]],[[2,1],["down"]],[[0,1],["up"]]];
const paths2=[[[1,1],["right","down"]],[[3,3],["left","up"]],[[0,2],["right","right"]],[[2,4],["up","left"]],[[4,1],["down","left"]],[[2,0],["down","right"]],[[3,4],["left","up","up"]],[[0,0],["right","down","right"]]];
const addedTopics=["connect","copy","parts","view"];
const segment=(a,b)=>[a.join(","),b.join(",")].sort().join("~"),segmentKey=edges=>[...edges].sort().join("|");
// Equality of drawn line coverage, not equality of the individual strokes.
// Split integer-coordinate segments at every lattice point; the primitive
// intervals are uniquely determined, even for diagonal lines.
function segmentCoverage(raw,n){if(typeof raw!=="string"||!Number.isInteger(n)||n<2||n>8||raw.length>20000)return null;if(!raw)return "";const out=new Set(),gcd=(a,b)=>b?gcd(b,a%b):a;
 for(const e of raw.split("|")){if(!/^\d+,\d+~\d+,\d+$/.test(e))return null;const [a,b]=e.split("~").map(p=>p.split(",").map(Number));if(!valid(a,n)||!valid(b,n))return null;const dx=b[0]-a[0],dy=b[1]-a[1],k=gcd(Math.abs(dx),Math.abs(dy));if(!k)return null;for(let i=0;i<k;i++){const p=[a[0]+dx/k*i,a[1]+dy/k*i],q=[a[0]+dx/k*(i+1),a[1]+dy/k*(i+1)];out.add(segment(p,q))}}
 return segmentKey(out)
}
const linkPaths1=[[[0,0],[2,0],[2,1]],[[0,2],[0,0],[1,0]],[[2,2],[0,2],[1,0]],[[0,0],[1,2],[2,2]],[[0,1],[1,0],[2,1]],[[0,2],[1,1],[2,0],[2,2]],[[0,0],[0,2],[2,2],[1,1]],[[1,0],[2,1],[1,2],[0,1]]];
const linkPaths2=[[[0,0],[3,0],[3,3],[1,3]],[[1,0],[4,2],[2,4],[0,2]],[[0,4],[0,1],[2,1],[4,3]],[[0,0],[4,4],[4,0],[2,2]],[[2,0],[4,2],[2,4],[0,2],[2,0]],[[0,1],[1,3],[3,3],[4,1],[2,0]],[[1,4],[1,1],[3,1],[3,4],[1,4]],[[0,0],[4,0],[2,2],[4,4],[0,4]]];
const copySmall=[[[0,0],[1,0],[0,1]],[[1,0],[2,0],[2,1]],[[0,1],[0,2],[1,2]],[[1,1],[2,1],[2,2]],[[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]],[[0,0],[2,0],[1,2]],[[1,0],[0,1],[2,1],[1,2]]];
function partResult(q,indices){const counts=new Map();for(const i of new Set(indices)){if(!Number.isInteger(i)||i<0||i>=q.parts.length)continue;for(const p of q.parts[i]){const k=p.join(",");counts.set(k,(counts.get(k)||0)+1)}}return {cells:[...counts.keys()].map(k=>k.split(",").map(Number)),overlap:[...counts].filter(([,v])=>v>1).map(([k])=>k)}}
function silhouette(heights,side){const n=heights.length,columns=Array.from({length:n},(_,i)=>Math.max(...heights.map((row,j)=>side==="front"?row[i]:heights[i][j])));return columns.flatMap((h,x)=>Array.from({length:h},(_,i)=>[x,n-1-i]))}
// Orthographic projection: front looks from y=0 along +y, right from x=n-1 along -x.
function projectionColumn(q,index){
 if(!q||q.topic!=="view"||!["front","right"].includes(q.side)||!Number.isInteger(index)||index<0||index>=q.n)throw RangeError("projection column");
 const n=q.n,stacks=Array.from({length:n},(_,depth)=>{const x=q.side==="front"?index:n-1-depth,y=q.side==="front"?depth:index;return {x,y,height:q.heights[y][x]}});
 const max=Math.max(...stacks.map(s=>s.height)),levels=Array.from({length:max},(_,z)=>({z,first:stacks.findIndex(s=>s.height>z),count:stacks.filter(s=>s.height>z).length}));
 return {index,stacks,max,levels,cells:Array.from({length:max},(_,i)=>[index,n-1-i])}
}
function projectionFrame(q,stage){
 if(!q||q.topic!=="view"||!Number.isInteger(stage)||stage<0||stage>q.n)throw RangeError("projection stage");
 const columns=Array.from({length:q.n},(_,i)=>projectionColumn(q,i));
 return {stage,column:stage?columns[stage-1]:null,cells:columns.slice(0,stage).flatMap(c=>c.cells),columns};
}
function newQuestion(topic,level,index,meta){
 const id="SF2-"+topic+"-"+level+"-"+(index+1),base={id,topic,level,index,hint:meta.hint};
 if(topic==="connect"){const n=level===1?3:5,points=(level===1?linkPaths1:linkPaths2)[index],segments=points.slice(1).map((p,i)=>segment(points[i],p));return {...base,n,source:points.filter((p,i)=>points.findIndex(t=>t.join(",")===p.join(","))===i),segments,answer:segmentKey(segments),prompt:"おてほんと おなじ 線を 引こう",explain:"線の両はしの点を選ぶと、同じかたちができるね。"}}
 if(topic==="copy"){const n=level===1?3:5,source=level===1?copySmall[index]:transform(shapes[index],5,ops[index]);return {...base,n,source,target:source,answer:key(source),prompt:"おてほんと おなじ マスを ぬろう",explain:"同じ行と列のマスをぬると、ぴったり重なるよ。"}}
 if(topic==="parts"){const n=5,source=transform(shapes[index],n,ops[(index+level*2)%8]),split=level===1?1:Math.ceil(source.length/2),a=source.slice(0,split),b=source.slice(split),outside=Array.from({length:n*n},(_,i)=>[i%n,Math.floor(i/n)]).filter(p=>!source.some(t=>t.join(",")===p.join(","))),badA=[...a.slice(1),outside[(index+level)%outside.length]],badB=[...b.slice(1),outside[(index+level+5)%outside.length]],parts=[a,b,badA,badB],offset=(index+level)%4,choices=parts.map((_,i)=>parts[(i+4-offset)%4]),answer=[offset,(offset+1)%4].sort((x,y)=>x-y).join(",");return {...base,n,source,target:source,parts:choices,answer,prompt:"2つの パーツで おなじ かたちを つくろう",explain:"すき間も重なりもなく、2つのパーツが見本と同じ場所をぬるよ。"}}
 const n=level===1?3:4,side=level===1?"front":index%2?"right":"front",heights=Array.from({length:n},(_,y)=>Array.from({length:n},(_,x)=>(index*(x+1)+y*(x+2)+x*x+y*y+(x===y?1:0))%(n+1)));heights[index%n][(index+1)%n]=n;
 const source=heights.flatMap((r,y)=>r.flatMap((v,x)=>v?[[x,y]]:[])),target=silhouette(heights,side),columns=Array.from({length:n},(_,x)=>target.filter(p=>p[0]===x).length),variants=[target];
 for(let x=0;x<n&&variants.length<4;x++){const hs=[...columns];hs[x]=hs[x]===n?n-1:hs[x]+1;const ps=hs.flatMap((v,j)=>Array.from({length:v},(_,i)=>[j,n-1-i]));if(ps.length&&variants.every(v=>key(v)!==key(ps)))variants.push(ps)}
 const offset=(index+level)%4,choices=variants.map((_,i)=>variants[(i+4-offset)%4]);return {...base,n,source,heights,side,choices,target,answer:String(offset),prompt:side==="front"?"まえから 見た かたちを えらぼう":"右から 見た かたちを えらぼう",command:side==="front"?"まえから 見る":"右から 見る",explain:"同じ列で積み木が重なるので、その列の一番高いところまで見えるよ。"}
}
function parseTopic(raw){return topics.some(t=>t.id===raw)?raw:"position"}
function parseLevel(raw){return Number(raw)===2?2:1}
function question(topic,level,index){if(!topics.some(t=>t.id===topic)||!levels.includes(level)||!Number.isInteger(index)||index<0||index>=8)throw RangeError("visual condition");
 const id=version+"-"+topic+"-"+level+"-"+(index+1),meta=topics.find(t=>t.id===topic);if(addedTopics.includes(topic))return newQuestion(topic,level,index,meta);
 if(topic==="position"){const n=level===1?3:5,p=(level===1?positions1:positions2)[index];return {id,topic,level,index,n,prompt:"おなじ ばしょを えらぼう",source:[[...p]],answer:p.join(","),hint:meta.hint,explain:"上から"+(p[1]+1)+"ばん目、左から"+(p[0]+1)+"ばん目だね。"}}
 if(topic==="path"){const n=level===1?3:5,[start,steps]=(level===1?paths1:paths2)[index],path=trace(start,steps,n);return {id,topic,level,index,n,prompt:"やじるしの とおりに すすもう",source:[[...start]],steps:[...steps],path,answer:path.at(-1).join(","),hint:meta.hint,explain:"矢印の順番に、1マスずつ進むと着くよ。"}}
 const n=5,source=transform(shapes[(index+(level-1)*3)%8],n,ops[(index+(level-1)*2)%4]),op=topic==="turn"?(level===1?"cw":["ccw","half","cw","ccw"][index%4]):level===1?"flipX":index%2?"flipY":"flipX";
 const target=transform(source,n,op),wrong=(topic==="turn"?["same","cw","half","ccw","flipX","flipY"]:["same","flipX","flipY","cw","ccw","half"]).filter(x=>x!==op).slice(0,3),variants=[target,...wrong.map(o=>transform(source,n,o))],offset=(index*3+level+(topic==="mirror"?1:0))%4,choices=variants.map((_,i)=>variants[(i+4-offset)%4]),answer=String(offset);
 const command={cw:"右へ 90°",ccw:"左へ 90°",half:"半分 まわす（180°）",flipX:"たての 折り目",flipY:"よこの 折り目"}[op];
 return {id,topic,level,index,n,prompt:topic==="turn"?"まわした かたちを えらぼう":"折り返した かたちを えらぼう",source,op,command,choices,target,answer,hint:meta.hint,explain:topic==="turn"?"まわしても、マスの数やつながり方は変わらないよ。":"折り目からの距離は同じ。向きは反対になるよ。"}
}
// Comparison of the actual constructed shape to the target, independent of stroke order.
// Used only after the child checks the answer; no saved state or new problem IDs.
// Five manual stages of a rigid rotation or orthographic projection of a reflection.
// Cell corners are expressed in board coordinates; the central point is n/2.
function transformationFrame(q,stage){
 if(!q||!["turn","mirror"].includes(q.topic)||!Number.isInteger(stage)||stage<0||stage>4)throw RangeError("transformation stage");
 const c=q.n/2,axis=q.op==="flipX"?"vertical":q.op==="flipY"?"horizontal":null,angle=(axis?180:q.op==="half"?180:q.op==="ccw"?-90:90)*stage/4,a=angle*Math.PI/180,clean=v=>Math.abs(v)<1e-12?0:Math.abs(v-1)<1e-12?1:Math.abs(v+1)<1e-12?-1:v,cos=clean(Math.cos(a)),sin=clean(Math.sin(a));
 const move=([x,y])=>{const u=x-c,v=y-c;if(axis==="vertical")return [c+u*cos,y];if(axis==="horizontal")return [x,c+v*cos];return [c+u*cos-v*sin,c+u*sin+v*cos]};
 const tracked=q.source.reduce((best,p,i)=>{const d=(p[0]+.5-c)**2+(p[1]+.5-c)**2;return d>best.d?{i,d}:best},{i:0,d:-1}).i;
 const polygons=q.source.map(([x,y])=>[[x,y],[x+1,y],[x+1,y+1],[x,y+1]].map(move)),p=q.source[tracked];
 return {stage,angle,axis,center:[c,c],polygons,tracked,marker:move([p[0]+.5,p[1]+.5])};
}
// Position matching and routes are separate from relative-direction questions.
function positionGuide(q,stage){if(!q||!["position","path"].includes(q.topic)||!Number.isInteger(stage))throw RangeError("position guide");const steps=q.topic==="position"?[]:q.steps,path=q.topic==="position"?q.source:trace(q.source[0],steps,q.n),last=q.topic==="position"?2:steps.length;if(stage<0||stage>last)throw RangeError("position guide stage");
 const [x,y]=q.source[0],point=q.topic==="position"?[x,y]:path[stage];return {stage,last,point:[...point],path:path.slice(0,q.topic==="position"?1:stage+1).map(p=>[...p]),direction:q.topic==="path"&&stage?steps[stage-1]:null,row:point[1]+1,column:point[0]+1,showRow:q.topic==="position"&&stage>=1,showColumn:q.topic==="position"&&stage>=2};
}
function constructionReview(q,raw){
 let actual,expected,overlap=[];
 if(q.topic==="connect"){const a=segmentCoverage(raw,q.n),b=segmentCoverage(q.answer,q.n);if(a===null||b===null)return null;actual=a?a.split("|"):[];expected=b?b.split("|"):[]}
 else if(q.topic==="copy"){if(typeof raw!=="string")return null;actual=raw?raw.split(";"):[];if(actual.some(k=>!/^\d+,\d+$/.test(k)||!valid(k.split(",").map(Number),q.n)))return null;expected=q.target.map(p=>p.join(","))}
 else if(q.topic==="parts"){if(typeof raw!=="string")return null;const ids=raw?raw.split(","):[];if(ids.length>2||ids.some(k=>!/^\d+$/.test(k)||Number(k)>=q.parts.length)||new Set(ids).size!==ids.length)return null;const r=partResult(q,ids.map(Number));actual=r.cells.map(p=>p.join(","));expected=q.target.map(p=>p.join(","));overlap=r.overlap.slice().sort()}
 else return null;
 const a=new Set(actual),b=new Set(expected);
 return {matching:[...b].filter(k=>a.has(k)).sort(),missing:[...b].filter(k=>!a.has(k)).sort(),extra:[...a].filter(k=>!b.has(k)).sort(),overlap}
}
function correct(q,raw){if(q.topic==="connect"){const drawn=segmentCoverage(raw,q.n),expected=segmentCoverage(q.answer,q.n);return drawn!==null&&expected!==null&&drawn===expected}if(q.topic==="parts"){const ids=String(raw).split(",").filter(Boolean).map(Number);if(ids.length!==2||new Set(ids).size!==2||ids.some(i=>!Number.isInteger(i)||i<0||i>=q.parts.length))return false;const r=partResult(q,ids);return !r.overlap.length&&key(r.cells)===key(q.target)}return String(raw)===q.answer}
return {version,topics,levels,arrows,directionNames,parseTopic,parseLevel,question,transform,trace,key,valid,correct,segment,segmentKey,segmentCoverage,constructionReview,transformationFrame,partResult,silhouette,projectionColumn,projectionFrame,positionGuide,addedTopics};
});
