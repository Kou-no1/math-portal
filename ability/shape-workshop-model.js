(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathShapeWorkshop=m})(globalThis,function(){
"use strict";
const version="SW1",n=6,levels=[1,2],topics=[{id:"slide",title:"すべらせて 重ねる",icon:"↔",description:"向きを変えずに移動",hint:"同じ角を見つけ、左右・上下に動かそう。"},{id:"rotate",title:"くるっと 回して 重ねる",icon:"↻",description:"回してから移動",hint:"出っぱりの向きを合わせ、それから位置を合わせよう。"},{id:"assemble",title:"2つの パーツで つくる",icon:"▦＋▦",description:"すき間なく組み立てる",hint:"大きなパーツから置いてみよう。重なりは×で表示するよ。"}];
const shapes=[[[0,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[0,1],[1,1],[1,2]],[[0,0],[1,0],[1,1],[1,2]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[0,1],[0,2],[1,2]],[[0,0],[0,1],[1,1],[2,1],[2,2]],[[0,0],[1,0],[2,0],[0,1],[1,1]]];
const second=[[[0,0],[1,0]],[[0,0],[0,1]],[[0,0],[1,0],[1,1]],[[0,0],[1,0],[2,0]],[[0,0],[0,1],[1,1]],[[0,0],[1,0],[0,1]],[[0,0],[1,0],[1,1],[1,2]],[[0,0],[1,0],[0,1],[1,1]]];
const k=p=>p.join(","),key=ps=>ps.map(k).sort().join(";"),clone=s=>s.map(p=>({...p}));
function normalize(ps){const x=Math.min(...ps.map(p=>p[0])),y=Math.min(...ps.map(p=>p[1]));return ps.map(p=>[p[0]-x,p[1]-y])}
function oriented(ps,turn){if(!Number.isInteger(turn)||turn<0||turn>3)throw RangeError("turn");let out=ps.map(p=>[...p]);for(let i=0;i<turn;i++)out=normalize(out.map(([x,y])=>[-y,x]));return out}
function cells(shape,placement){return oriented(shape,placement.turn).map(([x,y])=>[x+placement.x,y+placement.y])}
function bounds(ps){return [1+Math.max(...ps.map(p=>p[0])),1+Math.max(...ps.map(p=>p[1]))]}
function valid(q,i,p){return !!q.shapes[i]&&p&&Number.isInteger(p.x)&&Number.isInteger(p.y)&&Number.isInteger(p.turn)&&p.turn>=0&&p.turn<4&&(q.topic!=="slide"||p.turn===0)&&cells(q.shapes[i],p).every(([x,y])=>x>=0&&x<n&&y>=0&&y<n)}
function change(q,state,i,patch){if(!Number.isInteger(i)||!state[i]||!valid(q,i,state[i]))return null;const next={...state[i],...patch};if(!valid(q,i,next))return null;const out=clone(state);out[i]=next;return out}
function inspect(q,state){if(state.length!==q.shapes.length||state.some((p,i)=>!valid(q,i,p)))throw RangeError("placement");const occupied=new Map();for(const [i,p] of state.entries())for(const xy of cells(q.shapes[i],p)){const id=k(xy);if(!occupied.has(id))occupied.set(id,[]);occupied.get(id).push(i)}
 const target=new Set(q.target.map(k)),missing=[...target].filter(id=>!occupied.has(id)),extra=[...occupied.keys()].filter(id=>!target.has(id)),overlap=[...occupied].filter(([,ids])=>ids.length>1).map(([id])=>id);
 return {occupied,missing,extra,overlap,correct:!missing.length&&!extra.length&&!overlap.length}}
function parseTopic(raw){return topics.some(t=>t.id===raw)?raw:"slide"}function parseLevel(raw){return Number(raw)===2?2:1}
function question(topic,level,index){if(!topics.some(t=>t.id===topic)||!levels.includes(level)||!Number.isInteger(index)||index<0||index>=8)throw RangeError("workshop question");
 const meta=topics.find(t=>t.id===topic),parts=[shapes[index].map(p=>[...p])],turn=topic==="slide"?0:level===1?1:[3,2,1,3][index%4];
 let initial=[{x:0,y:0,turn:0}],solution=[{x:level===1?1+index%2:2+index%2,y:level===1?1+Math.floor(index/2)%2:2+Math.floor(index/2)%2,turn}];
 if(topic==="assemble"){parts.push(second[index].map(p=>[...p]));initial.push({x:3,y:3,turn:0});const aTurn=level===1?0:index%3+1,bTurn=level===1?0:(index+1)%3+1,[aw,ah]=bounds(oriented(parts[0],aTurn)),[bw,bh]=bounds(oriented(parts[1],bTurn)),x=aw+bw<=5?1:0,y=level===1?1:2;solution=[{x,y,turn:aTurn},{x:x+aw,y:Math.min(y+(index%2),n-bh),turn:bTurn}]}
 const target=solution.flatMap((p,i)=>cells(parts[i],p)),q={id:version+"-"+topic+"-"+level+"-"+(index+1),topic,level,index,n,shapes:parts,initial,solution,target,prompt:meta.title,hint:meta.hint};
 if(target.length!==new Set(target.map(k)).size||!solution.every((p,i)=>valid(q,i,p))||!initial.every((p,i)=>valid(q,i,p))||inspect(q,initial).correct||!inspect(q,solution).correct)throw Error("invalid workshop "+q.id);return q}
function frames(q){let state=clone(q.initial);const out=[{label:"はじめの ばしょ",state:clone(state)}];function apply(i,patch,label){const v=change(q,state,i,patch);if(!v)throw Error("invalid worked step");state=v;out.push({label,state:clone(state)})}
 for(const [i,t] of q.solution.entries()){while(state[i].turn!==t.turn)apply(i,{turn:(state[i].turn+1)%4},"パーツ "+(i+1)+" を 右へ90°");while(state[i].x!==t.x)apply(i,{x:state[i].x+Math.sign(t.x-state[i].x)},"パーツ "+(i+1)+" を "+(state[i].x<t.x?"右":"左")+"へ1マス");while(state[i].y!==t.y)apply(i,{y:state[i].y+Math.sign(t.y-state[i].y)},"パーツ "+(i+1)+" を "+(state[i].y<t.y?"下":"上")+"へ1マス")}
 if(!inspect(q,state).correct)throw Error("worked answer");return out}
return {version,n,levels,topics,parseTopic,parseLevel,question,oriented,cells,valid,change,inspect,frames,key,clone};
});
