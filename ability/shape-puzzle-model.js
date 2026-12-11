(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathShapePuzzle=m})(globalThis,function(){
"use strict";
const version="SP1",n=8,levels=[1,2],perLevel=4,topics=[
{id:"triangles",title:"三角形を あわせる",desc:"2枚で正方形や大きな三角形",hint:"同じ長さの辺を合わせてみよう。"},
{id:"quadrilaterals",title:"四角形を つくる",desc:"長方形と三角形で台形・平行四辺形",hint:"まっすぐな辺と斜めの辺をよく見よう。"},
{id:"silhouettes",title:"いろいろな かたち",desc:"家や矢印のシルエット",hint:"大きなパーツを先に置き、残った形を見よう。"},
{id:"tangram",title:"7まいの タングラム",desc:"5枚の三角形・正方形・平行四辺形",hint:"大きな三角形から。平行四辺形は裏返すこともできるよ。"},
{id:"tangram-figures",title:"7まいで いろいろな かたち",desc:"ねこ・さかな・ヨット・おどる人／45°回転",hint:"大きなピースを先に置こう。近くの角にそろうよ。"}];
const clone=s=>s.map(p=>({...p})),tri=s=>[[0,0],[s,0],[0,s]],rect=(w,h)=>[[0,0],[w,0],[w,h],[0,h]],cross=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
function area2(ps){return Math.abs(ps.reduce((s,p,i)=>{const q=ps[(i+1)%ps.length];return s+p[0]*q[1]-p[1]*q[0]},0))}
function rotateRaw(ps,r){let out=ps.map(p=>[...p]);for(let i=0;i<r;i++)out=out.map(([x,y])=>[-y,x]);return out}
function normalize(ps){const x=Math.min(...ps.map(p=>p[0])),y=Math.min(...ps.map(p=>p[1]));return ps.map(p=>[p[0]-x,p[1]-y])}
function oriented(ps,r){if(!Number.isInteger(r)||r<0||r>3)throw RangeError("rotation");return normalize(rotateRaw(ps,r))}
function polygon(shape,p){const source=p.flip?shape.map(([x,y])=>[-x,y]).reverse():shape;return (p.eight?normalize(rotate45(source,p.turn)):oriented(source,p.turn)).map(([x,y])=>[x+p.x,y+p.y])}
function valid(q,i,p){if(q.advanced)return validAdvanced(q,i,p);return !!q.pieces[i]&&p&&Number.isInteger(p.x)&&Number.isInteger(p.y)&&Number.isInteger(p.turn)&&p.turn>=0&&p.turn<4&&(p.flip===undefined||typeof p.flip==="boolean")&&(!p.flip||q.topic==="tangram"&&i===5)&&polygon(q.pieces[i],p).every(([x,y])=>x>=0&&x<=n&&y>=0&&y<=n)}
function change(q,state,i,patch){if(!Number.isInteger(i)||!state[i])return null;const p={...state[i],...patch};if(!valid(q,i,p))return null;const out=clone(state);out[i]=p;return out}
// Exact integer-sixth barycenters of the four triangles formed by both square diagonals.
// Integer vertices and axis/45-degree edges ensure no atom is partially covered.
const offsets=[[3,1],[5,3],[3,5],[1,3]];
function atoms(ps){const out=[],scaled=ps.map(p=>p.map(v=>6*v));for(let y=0;y<n;y++)for(let x=0;x<n;x++)for(let d=0;d<4;d++){const [u,v]=offsets[d],p=[6*x+u,6*y+v];if(scaled.every((a,i)=>cross(a,scaled[(i+1)%scaled.length],p)>=0))out.push((y*n+x)*4+d)}return out}
function atomVertices(id){const d=id%4,i=(id-d)/4,x=i%n,y=Math.floor(i/n),corners=[[2*x,2*y],[2*x+2,2*y],[2*x+2,2*y+2],[2*x,2*y+2]];return [corners[d],corners[(d+1)%4],[2*x+1,2*y+1]]}
function outline(ids){const edges=new Map();for(const id of ids){const ps=atomVertices(id);for(let i=0;i<3;i++){const a=ps[i],b=ps[(i+1)%3],k=[a.join(","),b.join(",")].sort().join("~");if(edges.has(k))edges.delete(k);else edges.set(k,[a,b])}}return [...edges.values()].map(e=>e.map(p=>p.map(v=>v/2)))}
function inspect(q,state){if(q.advanced)return inspectAdvanced(q,state);if(state.length!==q.pieces.length||state.some((p,i)=>!valid(q,i,p)))throw RangeError("placement");const counts=new Map();for(const [i,p] of state.entries())for(const a of atoms(polygon(q.pieces[i],p)))counts.set(a,(counts.get(a)||0)+1);const wanted=new Set(q.target),missing=q.target.filter(a=>!counts.has(a)),extra=[...counts.keys()].filter(a=>!wanted.has(a)),overlap=[...counts].filter(([,c])=>c>1).map(([a])=>a);return {missing,extra,overlap,correct:!missing.length&&!extra.length&&!overlap.length,covered:counts.size}}
// Seven classical tangram pieces from a 4×4 square, in a fixed order.
const tangramPieces=[
[[0,0],[4,0],[2,2]],[[0,0],[2,2],[0,4]],[[2,0],[2,2],[0,2]],[[0,1],[1,0],[2,1],[1,2]],[[0,1],[1,0],[1,2]],[[0,1],[1,0],[3,0],[2,1]],[[0,1],[1,0],[2,1]]];
const tangramNames=["大きな三角形","大きな三角形","中くらいの三角形","正方形","小さな三角形","平行四辺形","小さな三角形"];
const tangramTargets=[
{name:"正方形",outline:[[2,2],[6,2],[6,6],[2,6]],poses:[[2,2,0],[2,2,0],[4,4,0],[4,3,0],[5,2,0],[2,5,0],[3,4,0]]},
{name:"大きな 三角形",outline:[[0,2],[8,2],[4,6]],poses:[[0,2,0],[4,2,1],[2,2,0],[4,3,0],[4,2,2],[2,4,0,true],[3,5,2]]},
{name:"平行四辺形",outline:[[0,2],[4,2],[8,6],[4,6]],poses:[[0,2,0],[4,4,3],[2,2,0],[4,3,0],[4,2,2],[2,4,0,true],[3,5,2]]},
{name:"台形",outline:[[0,2],[6,2],[2,6],[0,6]],poses:[[0,2,0],[0,2,0],[0,4,0],[3,2,0],[4,2,3],[2,3,1,true],[3,3,1]]}
];
function tangramQuestion(level,index){
 const entry=tangramTargets[index],pieces=tangramPieces.map(ps=>ps.map(p=>[...p])),base=entry.poses.map(([x,y,turn,flip=false])=>({x,y,turn,flip})),turn=level===2?1:0,transform=ps=>turn?ps.map(([x,y])=>[n-y,x]):ps.map(p=>[...p]);
 // Rotating the full board keeps the known dissection exact. Translate the symmetric square for a distinct second condition.
 const dx=level===2&&index===0?1:0,dy=level===2&&index===0?-1:0,shift=ps=>transform(ps).map(([x,y])=>[x+dx,y+dy]);
 const solution=base.map((p,i)=>{const ps=shift(polygon(pieces[i],p));return {x:Math.min(...ps.map(p=>p[0])),y:Math.min(...ps.map(p=>p[1])),turn:(p.turn+turn)%4,flip:p.flip}});
 const slots=[[0,0],[4,0],[0,2],[2,2],[6,4],[0,5],[3,5]],initial=slots.map(([x,y])=>({x,y,turn:0,flip:false})),target=atoms(shift(entry.outline));
 const q={id:"SP2-tangram-"+level+"-"+(index+1),topic:"tangram",level,index,n,pieces,initial,solution,target,name:entry.name,prompt:"7まいで "+entry.name+" を つくろう",hint:topics.find(t=>t.id==="tangram").hint};
 if(target.length!==64||!initial.every((p,i)=>valid(q,i,p))||!solution.every((p,i)=>valid(q,i,p))||inspect(q,initial).correct||inspect(q,initial).overlap.length||!inspect(q,solution).correct)throw Error("invalid "+q.id);return q
}
// SP3 continuous geometry, separate from the original quarter-cell engine.
const EPS=1e-7,ROOT2=Math.SQRT2,cs=[1,Math.SQRT1_2,0,-Math.SQRT1_2,-1,-Math.SQRT1_2,0,Math.SQRT1_2],sn=[0,Math.SQRT1_2,1,Math.SQRT1_2,0,-Math.SQRT1_2,-1,-Math.SQRT1_2];
function rotate45(ps,t){if(!Number.isInteger(t)||t<0||t>7)throw RangeError("45-degree turn");return ps.map(([x,y])=>[x*cs[t]-y*sn[t],x*sn[t]+y*cs[t]])}
function validAdvanced(q,i,p){return !!q.pieces[i]&&p&&p.eight===true&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isInteger(p.turn)&&p.turn>=0&&p.turn<8&&typeof p.flip==="boolean"&&(!p.flip||i===5)&&polygon(q.pieces[i],p).every(([x,y])=>x>=-EPS&&x<=q.n+EPS&&y>=-EPS&&y<=q.n+EPS)}
function area(ps){return ps.length<3?0:area2(ps)/2}
function clip(subject,by){if(by.length<3||area(by)<=EPS)return [];let out=subject.map(p=>[...p]);for(let j=0;j<by.length&&out.length;j++){const a=by[j],b=by[(j+1)%by.length],input=out;out=[];for(let i=0;i<input.length;i++){const s=input[i],e=input[(i+1)%input.length],ds=cross(a,b,s),de=cross(a,b,e),si=ds>=-EPS,ei=de>=-EPS;if(si!==ei){const t=Math.max(0,Math.min(1,ds/(ds-de)));out.push([s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t])}if(ei)out.push(e)}}return out}
function unionArea(polys){let total=0;function visit(p,start,sign){const a=area(p);if(a<=EPS)return;total+=sign*a;for(let j=start;j<polys.length;j++)visit(clip(p,polys[j]),j+1,-sign)}for(let i=0;i<polys.length;i++)visit(polys[i],i+1,1);return Math.max(0,total)}
function inspectAdvanced(q,state){if(state.length!==q.pieces.length||state.some((p,i)=>!valid(q,i,p)))throw RangeError("placement");const ps=state.map((p,i)=>polygon(q.pieces[i],p)),overlap=[];for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const a=clip(ps[i],ps[j]);if(area(a)>EPS)overlap.push(a)}const union=unionArea(ps),covered=q.targetPolygons.reduce((s,t)=>s+unionArea(ps.map(p=>clip(p,t))),0),missingArea=Math.max(0,16-covered),extraArea=Math.max(0,union-covered),overlapArea=Math.max(0,ps.reduce((s,p)=>s+area(p),0)-union);return {missing:missingArea>EPS?[missingArea]:[],extra:extraArea>EPS?[extraArea]:[],overlap,missingArea,extraArea,overlapArea,covered,correct:missingArea<=EPS&&extraArea<=EPS&&overlapArea<=EPS&&!overlap.length}}
const pointKey=p=>p.map(v=>Math.round(v*1e7)).join(",");
function polygonBoundary(polys){const vertices=polys.flat(),edges=new Map();for(const ps of polys)for(let i=0;i<ps.length;i++){const a=ps[i],b=ps[(i+1)%ps.length],dx=b[0]-a[0],dy=b[1]-a[1],len=dx*dx+dy*dy;if(len<EPS)continue;const ts=[0,1];for(const p of vertices){if(Math.abs(cross(a,b,p))>EPS)continue;const t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/len;if(t>EPS&&t<1-EPS&&!ts.some(v=>Math.abs(t-v)<EPS))ts.push(t)}ts.sort((x,y)=>x-y);for(let j=1;j<ts.length;j++){const p=ts.slice(j-1,j+1).map(t=>[a[0]+dx*t,a[1]+dy*t]),k=p.map(pointKey).sort().join("~");if(edges.has(k))edges.delete(k);else edges.set(k,p)}}return [...edges.values()]}
function boundaryCorners(edges){const m=new Map();for(const [a,b] of edges)for(const [p,q] of [[a,b],[b,a]]){const k=pointKey(p),v=m.get(k)||{p,neighbors:[]};v.neighbors.push(q);m.set(k,v)}return [...m.values()].filter(v=>v.neighbors.length!==2||Math.abs(cross(v.neighbors[0],v.p,v.neighbors[1]))>EPS).map(v=>v.p)}
function snap(q,state,i,patch,guide=false){if(!q.advanced)return patch;const p={...state[i],...patch},shape=q.pieces[i];if(!shape)return patch;const local=polygon(shape,{...p,x:0,y:0}),w=Math.max(...local.map(v=>v[0])),h=Math.max(...local.map(v=>v[1])),raw={...p,x:Math.max(0,Math.min(q.n-w,p.x)),y:Math.max(0,Math.min(q.n-h,p.y))};const refs=[...boundaryCorners(polygonBoundary(q.targetPolygons)),...state.flatMap((s,j)=>j===i?[]:polygon(q.pieces[j],s))];if(guide)refs.push(...q.targetPolygons.flat());let best=null,dist=.32;for(const a of local)for(const b of refs){const x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x-raw.x,y-raw.y);if(d<dist&&validAdvanced(q,i,{...raw,x,y})){dist=d;best={...raw,x,y}}}return best||raw}
const figureSpecs=[
{name:"ねこ",poses:[[0,1,4],[6,1,2],[0,3,4],[0,3,1],[4,3,0],[0,-1,3],[6,4,0]]},
{name:"さかな",poses:[[0,2,3],[6,2,1],[2,0,1],[0,5,1],[4,0,3],[0,4,4],[4,0,3]]},
{name:"ヨット",poses:[[2,2*ROOT2-2,0],[0,2*ROOT2,0],[1,ROOT2,4+ROOT2],[1,2*ROOT2,4],[1,3*ROOT2,4],[1,0,4],[1,ROOT2,4]]},
{name:"おどる 人",poses:[[0,2,2],[6,2,4],[2,2,6],[0,3,0],[0,5,2],[0,-1,2],[4,4,6]]}];
function figureQuestion(level,index){const e=figureSpecs[index],pieces=tangramPieces.map(ps=>ps.map(p=>[...p])),base=e.poses.map(([turn,x,y])=>({turn,x,y,flip:false,eight:true})),turn=level===2?1:0,rotated=base.map((p,i)=>rotate45(polygon(pieces[i],p),turn)),all=rotated.flat(),minX=Math.min(...all.map(p=>p[0])),minY=Math.min(...all.map(p=>p[1])),w=Math.max(...all.map(p=>p[0]))-minX,h=Math.max(...all.map(p=>p[1]))-minY,board=12,ox=(board-w)/2,oy=(board-h)/2;
 const solution=rotated.map((ps,i)=>({x:Math.min(...ps.map(p=>p[0]))-minX+ox,y:Math.min(...ps.map(p=>p[1]))-minY+oy,turn:(base[i].turn+turn)%8,flip:false,eight:true})),targetPolygons=solution.map((p,i)=>polygon(pieces[i],p));
 const slots=[[0,0],[8,0],[0,5],[4,4],[10,6],[0,10],[5,10]],initial=slots.map(([x,y])=>({x,y,turn:0,flip:false,eight:true}));const q={id:"SP3-figures-"+level+"-"+(index+1),topic:"tangram-figures",advanced:true,level,index,n:board,pieces,initial,solution,targetPolygons,name:e.name,prompt:"7まいで "+e.name+" を つくろう",hint:topics.find(t=>t.id==="tangram-figures").hint};
 const first=inspectAdvanced(q,initial),final=inspectAdvanced(q,solution),total=unionArea(targetPolygons);if(!initial.every((p,i)=>validAdvanced(q,i,p))||first.correct||first.overlap.length||Math.abs(total-16)>EPS||!final.correct)throw Error("invalid "+q.id+" "+JSON.stringify({total,first: first.overlap.length,final}));return q}
function parseTopic(raw){return topics.some(t=>t.id===raw)?raw:"triangles"}function parseLevel(raw){return Number(raw)===2?2:1}
function question(topic,level,index){if(!topics.some(t=>t.id===topic)||!levels.includes(level)||!Number.isInteger(index)||index<0||index>=perLevel)throw RangeError("puzzle");if(topic==="tangram")return tangramQuestion(level,index);if(topic==="tangram-figures")return figureQuestion(level,index);const meta=topics.find(t=>t.id===topic),pieces=[],poses=[];const put=(ps,x,y,turn=0)=>{pieces.push(ps);poses.push({x,y,turn})};let name;
if(topic==="triangles"){const s=level+1;if(index%2===0){put(tri(s),0,0);put(tri(s),0,0,2);name="正方形"}else{put(tri(s),0,0,1);put(tri(s),s,0);name="大きな 三角形"}}
else if(topic==="quadrilaterals"){const w=level+1;put(rect(w,2),2,0);put(tri(2),0,0,1);if(level===2)put(tri(2),2+w,0,index%2?3:0);name=level===2&&index%2?"平行四辺形":"台形"}
else{const house=index%2===0,w=house?4:2,x=house?0:1;put(tri(2),0,0,2);put(tri(2),2,0,3);if(level===1)put(rect(w,2),x,2);else{put(rect(w/2,2),x,2);put(rect(w/2,2),x+w/2,2)}name=house?"おうち":"やじるし"}
const turn=level===1?(index<2?0:1):(index+1)%4,raw=poses.map((p,i)=>rotateRaw(polygon(pieces[i],p),turn)),all=raw.flat(),minX=Math.min(...all.map(p=>p[0])),minY=Math.min(...all.map(p=>p[1])),w=Math.max(...all.map(p=>p[0]))-minX,h=Math.max(...all.map(p=>p[1]))-minY,ox=Math.min(1+index%2,n-w),oy=Math.min(1+Math.floor(index/2)*2,n-h);
const solution=raw.map((ps,i)=>({x:Math.min(...ps.map(p=>p[0]))-minX+ox,y:Math.min(...ps.map(p=>p[1]))-minY+oy,turn:(poses[i].turn+turn)%4}));
const slots=[[0,0],[4,0],[0,4],[4,4]],initial=pieces.map((_,i)=>({x:slots[i][0],y:slots[i][1],turn:0})),target=pieces.flatMap((ps,i)=>atoms(polygon(ps,solution[i]))).sort((a,b)=>a-b),q={id:version+"-"+topic+"-"+level+"-"+(index+1),topic,level,index,n,pieces,initial,solution,target,name,prompt:name+" を つくろう",hint:meta.hint};
if(target.length!==new Set(target).size||!initial.every((p,i)=>valid(q,i,p))||!solution.every((p,i)=>valid(q,i,p))||inspect(q,initial).correct||!inspect(q,solution).correct||target.length!==pieces.reduce((s,p)=>s+2*area2(p),0))throw Error("invalid puzzle "+q.id);return q}
return {version,n,levels,perLevel,topics,parseTopic,parseLevel,question,clone,area2,oriented,polygon,valid,change,atoms,atomVertices,outline,inspect,tangramNames,rotate45,clip,unionArea,polygonBoundary,snap,EPS};
});
