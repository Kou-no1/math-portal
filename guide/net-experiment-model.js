(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("../lab/model.js"));else root.MathNetExperiment=factory(root.MathLabModel)})(globalThis,function(L){
"use strict";if(!L)throw Error("lab model required");
const version="NE1",size=6,letters=["A","B","C","D","E","F"],key=p=>p.join(","),dirs=[[1,0],[-1,0],[0,1],[0,-1]];
const normal=n=>n.map(x=>Math.round(x)).join(",");
function cells(raw){
 if(!Array.isArray(raw)||raw.length>6||raw.some(p=>!Array.isArray(p)||p.length!==2||p.some(v=>!Number.isInteger(v)||v<0||v>=size))||new Set(raw.map(key)).size!==raw.length)throw RangeError("cells");
 return raw.map(p=>[...p]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])
}
function toggle(raw,p){const c=cells(raw);cells([p]);if(c.some(x=>key(x)===key(p)))return cells(c.filter(x=>key(x)!==key(p)));return c.length===6?c:cells([...c,p])}
function rotate(raw){const c=cells(raw);if(!c.length)return c;const x0=Math.min(...c.map(p=>p[0])),y0=Math.min(...c.map(p=>p[1])),h=Math.max(...c.map(p=>p[1]))-y0+1;return cells(c.map(([x,y])=>[h-1-(y-y0),x-x0]))}
function mirror(raw){const c=cells(raw);if(!c.length)return c;const max=Math.max(...c.map(p=>p[0])),minY=Math.min(...c.map(p=>p[1]));return cells(c.map(([x,y])=>[max-x,y-minY]))}
function topology(c){
 const occupied=new Set(c.map(key)),seen=new Set(c.length?[key(c[0])]:[]),queue=c.length?[c[0]]:[];let edges=0;
 for(const [x,y] of c)for(const [dx,dy] of dirs)if(occupied.has(key([x+dx,y+dy])))edges++;
 for(let i=0;i<queue.length;i++){const [x,y]=queue[i];for(const [dx,dy] of dirs){const p=[x+dx,y+dy],k=key(p);if(occupied.has(k)&&!seen.has(k)){seen.add(k);queue.push(p)}}}
 return {connected:seen.size===c.length,edges:edges/2}
}
const gallery=L.hexominoes().map((c,i)=>({id:i,cells:cells(c),key:L.canonical(c)}));
const byKey=new Map(gallery.map(g=>[g.key,g.id]));
function classify(raw){
 const c=cells(raw),base={cells:c,complete:c.length===6,valid:false,canFold:false,groups:[],opposites:[],id:null};
 if(c.length!==6)return {...base,kind:"count",reason:"正方形を6枚にしよう。"};
 const t=topology(c);
 if(!t.connected)return {...base,kind:"disconnected",reason:"6枚を辺と辺でつなごう。"};
 const id=byKey.get(L.canonical(c));if(id===undefined)throw Error("missing hexomino");
 if(t.edges!==5)return {...base,id,kind:"cycle",reason:"つながりが輪になっているので、立方体の辺に沿って折れないよ。"};
 const checked=L.checkNet(c),frames=L.frames(c,1),map=new Map();
 for(const [i,f] of frames.entries()){const k=normal(f.n);if(!map.has(k))map.set(k,[]);map.get(k).push(i)}
 const groups=[...map.values()].filter(g=>g.length>1),opposites=[];
 if(checked.valid)for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(frames[i].n.reduce((n,x,k)=>n+x*frames[j].n[k],0)<-.999999)opposites.push([i,j]);
 return {...base,id,valid:checked.valid,canFold:true,kind:checked.valid?"net":groups.length?"same-direction":"unmatched",groups,opposites,reason:checked.valid?"立方体になる！":groups.length?"90°折ると、同じ向きになる面があるよ。":"6枚の面が立方体の形に合わないよ。"}
}
function project([x,y,z],view){if(view===1)[x,y]=[-y,x];else if(view===2)[x,y]=[-x,-y];else if(view===3)[x,y]=[y,-x];return [x*.87-y*.62,x*.38+y*.54-z*.95,x*.589+y*.8265+z*.7054]}
function frame(raw,stage,view=0){
 const result=classify(raw);if(!result.canFold||!Number.isInteger(stage)||stage<0||stage>4||!Number.isInteger(view)||view<0||view>3)throw RangeError("frame");
 const c=result.cells;
 const all=Array.from({length:5},(_,j)=>L.frames(c,j/4).map(f=>L.vertices(f).map(p=>project(p,view))));
 const pts=all.flat(2),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),bounds=[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)];
 const faces=L.frames(c,stage/4).map((f,i)=>({i,points:all[stage][i].map(p=>p.slice(0,2)),depth:project(f.c,view)[2]})).sort((a,b)=>a.depth-b.depth);
 return {faces,bounds}
}
return {version,size,letters,cells,toggle,rotate,mirror,topology,gallery,classify,frame};
});
