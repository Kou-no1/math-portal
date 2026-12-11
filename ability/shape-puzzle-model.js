(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathShapePuzzle=m})(globalThis,function(){
"use strict";
const version="SP1",n=8,levels=[1,2],perLevel=4,topics=[
{id:"triangles",title:"三角形を あわせる",desc:"2枚で正方形や大きな三角形",hint:"同じ長さの辺を合わせてみよう。"},
{id:"quadrilaterals",title:"四角形を つくる",desc:"長方形と三角形で台形・平行四辺形",hint:"まっすぐな辺と斜めの辺をよく見よう。"},
{id:"silhouettes",title:"いろいろな かたち",desc:"家や矢印のシルエット",hint:"大きなパーツを先に置き、残った形を見よう。"},
{id:"tangram",title:"7まいの タングラム",desc:"5枚の三角形・正方形・平行四辺形",hint:"大きな三角形から。平行四辺形は裏返すこともできるよ。"}];
const clone=s=>s.map(p=>({...p})),tri=s=>[[0,0],[s,0],[0,s]],rect=(w,h)=>[[0,0],[w,0],[w,h],[0,h]],cross=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
function area2(ps){return Math.abs(ps.reduce((s,p,i)=>{const q=ps[(i+1)%ps.length];return s+p[0]*q[1]-p[1]*q[0]},0))}
function rotateRaw(ps,r){let out=ps.map(p=>[...p]);for(let i=0;i<r;i++)out=out.map(([x,y])=>[-y,x]);return out}
function normalize(ps){const x=Math.min(...ps.map(p=>p[0])),y=Math.min(...ps.map(p=>p[1]));return ps.map(p=>[p[0]-x,p[1]-y])}
function oriented(ps,r){if(!Number.isInteger(r)||r<0||r>3)throw RangeError("rotation");return normalize(rotateRaw(ps,r))}
function polygon(shape,p){const source=p.flip?shape.map(([x,y])=>[-x,y]).reverse():shape;return oriented(source,p.turn).map(([x,y])=>[x+p.x,y+p.y])}
function valid(q,i,p){return !!q.pieces[i]&&p&&Number.isInteger(p.x)&&Number.isInteger(p.y)&&Number.isInteger(p.turn)&&p.turn>=0&&p.turn<4&&(p.flip===undefined||typeof p.flip==="boolean")&&(!p.flip||q.topic==="tangram"&&i===5)&&polygon(q.pieces[i],p).every(([x,y])=>x>=0&&x<=n&&y>=0&&y<=n)}
function change(q,state,i,patch){if(!Number.isInteger(i)||!state[i])return null;const p={...state[i],...patch};if(!valid(q,i,p))return null;const out=clone(state);out[i]=p;return out}
// Exact integer-sixth barycenters of the four triangles formed by both square diagonals.
// Integer vertices and axis/45-degree edges ensure no atom is partially covered.
const offsets=[[3,1],[5,3],[3,5],[1,3]];
function atoms(ps){const out=[],scaled=ps.map(p=>p.map(v=>6*v));for(let y=0;y<n;y++)for(let x=0;x<n;x++)for(let d=0;d<4;d++){const [u,v]=offsets[d],p=[6*x+u,6*y+v];if(scaled.every((a,i)=>cross(a,scaled[(i+1)%scaled.length],p)>=0))out.push((y*n+x)*4+d)}return out}
function atomVertices(id){const d=id%4,i=(id-d)/4,x=i%n,y=Math.floor(i/n),corners=[[2*x,2*y],[2*x+2,2*y],[2*x+2,2*y+2],[2*x,2*y+2]];return [corners[d],corners[(d+1)%4],[2*x+1,2*y+1]]}
function outline(ids){const edges=new Map();for(const id of ids){const ps=atomVertices(id);for(let i=0;i<3;i++){const a=ps[i],b=ps[(i+1)%3],k=[a.join(","),b.join(",")].sort().join("~");if(edges.has(k))edges.delete(k);else edges.set(k,[a,b])}}return [...edges.values()].map(e=>e.map(p=>p.map(v=>v/2)))}
function inspect(q,state){if(state.length!==q.pieces.length||state.some((p,i)=>!valid(q,i,p)))throw RangeError("placement");const counts=new Map();for(const [i,p] of state.entries())for(const a of atoms(polygon(q.pieces[i],p)))counts.set(a,(counts.get(a)||0)+1);const wanted=new Set(q.target),missing=q.target.filter(a=>!counts.has(a)),extra=[...counts.keys()].filter(a=>!wanted.has(a)),overlap=[...counts].filter(([,c])=>c>1).map(([a])=>a);return {missing,extra,overlap,correct:!missing.length&&!extra.length&&!overlap.length,covered:counts.size}}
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
function parseTopic(raw){return topics.some(t=>t.id===raw)?raw:"triangles"}function parseLevel(raw){return Number(raw)===2?2:1}
function question(topic,level,index){if(!topics.some(t=>t.id===topic)||!levels.includes(level)||!Number.isInteger(index)||index<0||index>=perLevel)throw RangeError("puzzle");if(topic==="tangram")return tangramQuestion(level,index);const meta=topics.find(t=>t.id===topic),pieces=[],poses=[];const put=(ps,x,y,turn=0)=>{pieces.push(ps);poses.push({x,y,turn})};let name;
if(topic==="triangles"){const s=level+1;if(index%2===0){put(tri(s),0,0);put(tri(s),0,0,2);name="正方形"}else{put(tri(s),0,0,1);put(tri(s),s,0);name="大きな 三角形"}}
else if(topic==="quadrilaterals"){const w=level+1;put(rect(w,2),2,0);put(tri(2),0,0,1);if(level===2)put(tri(2),2+w,0,index%2?3:0);name=level===2&&index%2?"平行四辺形":"台形"}
else{const house=index%2===0,w=house?4:2,x=house?0:1;put(tri(2),0,0,2);put(tri(2),2,0,3);if(level===1)put(rect(w,2),x,2);else{put(rect(w/2,2),x,2);put(rect(w/2,2),x+w/2,2)}name=house?"おうち":"やじるし"}
const turn=level===1?(index<2?0:1):(index+1)%4,raw=poses.map((p,i)=>rotateRaw(polygon(pieces[i],p),turn)),all=raw.flat(),minX=Math.min(...all.map(p=>p[0])),minY=Math.min(...all.map(p=>p[1])),w=Math.max(...all.map(p=>p[0]))-minX,h=Math.max(...all.map(p=>p[1]))-minY,ox=Math.min(1+index%2,n-w),oy=Math.min(1+Math.floor(index/2)*2,n-h);
const solution=raw.map((ps,i)=>({x:Math.min(...ps.map(p=>p[0]))-minX+ox,y:Math.min(...ps.map(p=>p[1]))-minY+oy,turn:(poses[i].turn+turn)%4}));
const slots=[[0,0],[4,0],[0,4],[4,4]],initial=pieces.map((_,i)=>({x:slots[i][0],y:slots[i][1],turn:0})),target=pieces.flatMap((ps,i)=>atoms(polygon(ps,solution[i]))).sort((a,b)=>a-b),q={id:version+"-"+topic+"-"+level+"-"+(index+1),topic,level,index,n,pieces,initial,solution,target,name,prompt:name+" を つくろう",hint:meta.hint};
if(target.length!==new Set(target).size||!initial.every((p,i)=>valid(q,i,p))||!solution.every((p,i)=>valid(q,i,p))||inspect(q,initial).correct||!inspect(q,solution).correct||target.length!==pieces.reduce((s,p)=>s+2*area2(p),0))throw Error("invalid puzzle "+q.id);return q}
return {version,n,levels,perLevel,topics,parseTopic,parseLevel,question,clone,area2,oriented,polygon,valid,change,atoms,atomVertices,outline,inspect,tangramNames};
});
