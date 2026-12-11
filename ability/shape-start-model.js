(function(root,factory){const m=factory();if(typeof module==="object"&&module.exports)module.exports=m;else root.MathShapeStart=m})(globalThis,function(){
"use strict";
const version="SF1",topics=[
{id:"position",title:"おなじ ばしょ",sample:"●",description:"同じマスを見つけよう",hint:"上から何ばん目、左から何ばん目かな？",ability:"S03"},
{id:"path",title:"やじるし みち",sample:"→",description:"矢印のとおりに進もう",hint:"1つの矢印で1マス。順番にたどろう。",ability:"S04"},
{id:"turn",title:"くるっと まわす",sample:"↻",description:"回した形を見つけよう",hint:"形の出っぱりがどちらを向くか考えよう。",ability:"G02"},
{id:"mirror",title:"かがみの かたち",sample:"⇄",description:"折り目の向こうの形",hint:"折り目から同じ距離にあるマスを探そう。",ability:"G08"}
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
function parseTopic(raw){return topics.some(t=>t.id===raw)?raw:"position"}
function parseLevel(raw){return Number(raw)===2?2:1}
function question(topic,level,index){if(!topics.some(t=>t.id===topic)||!levels.includes(level)||!Number.isInteger(index)||index<0||index>=8)throw RangeError("visual condition");
 const id=version+"-"+topic+"-"+level+"-"+(index+1),meta=topics.find(t=>t.id===topic);
 if(topic==="position"){const n=level===1?3:5,p=(level===1?positions1:positions2)[index];return {id,topic,level,index,n,prompt:"おなじ ばしょを えらぼう",source:[[...p]],answer:p.join(","),hint:meta.hint,explain:"上から"+(p[1]+1)+"ばん目、左から"+(p[0]+1)+"ばん目だね。"}}
 if(topic==="path"){const n=level===1?3:5,[start,steps]=(level===1?paths1:paths2)[index],path=trace(start,steps,n);return {id,topic,level,index,n,prompt:"やじるしの とおりに すすもう",source:[[...start]],steps:[...steps],path,answer:path.at(-1).join(","),hint:meta.hint,explain:"矢印の順番に、1マスずつ進むと着くよ。"}}
 const n=5,source=transform(shapes[(index+(level-1)*3)%8],n,ops[(index+(level-1)*2)%4]),op=topic==="turn"?(level===1?"cw":["ccw","half","cw","ccw"][index%4]):level===1?"flipX":index%2?"flipY":"flipX";
 const target=transform(source,n,op),wrong=(topic==="turn"?["same","cw","half","ccw","flipX","flipY"]:["same","flipX","flipY","cw","ccw","half"]).filter(x=>x!==op).slice(0,3),variants=[target,...wrong.map(o=>transform(source,n,o))],offset=(index*3+level+(topic==="mirror"?1:0))%4,choices=variants.map((_,i)=>variants[(i+4-offset)%4]),answer=String(offset);
 const command={cw:"右へ 90°",ccw:"左へ 90°",half:"半分 まわす（180°）",flipX:"たての 折り目",flipY:"よこの 折り目"}[op];
 return {id,topic,level,index,n,prompt:topic==="turn"?"まわした かたちを えらぼう":"折り返した かたちを えらぼう",source,op,command,choices,target,answer,hint:meta.hint,explain:topic==="turn"?"まわしても、マスの数やつながり方は変わらないよ。":"折り目からの距離は同じ。向きは反対になるよ。"}
}
function correct(q,raw){return String(raw)===q.answer}
return {version,topics,levels,arrows,directionNames,parseTopic,parseLevel,question,transform,trace,key,valid,correct};
});
