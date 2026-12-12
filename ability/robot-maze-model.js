(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./robot-route-model.js"),require("./robot-route-plus-model.js"));else root.MathRobotMaze=factory(root.MathRobotRoute,root.MathRobotRoutePlus)})(globalThis,function(R,P){
"use strict";
if(!R||!P)throw Error("robot models required");
const version="RM1",sizes=[4,5],tools=["start","goal","wall","checkpoint","erase"],limit=R.limit,headings=[0,1,2,3];
const cellKey=p=>p.join(","),valid=(p,n)=>Array.isArray(p)&&p.length===2&&p.every(v=>Number.isInteger(v)&&v>=0&&v<n),point=(i,n)=>[i%n,Math.floor(i/n)],index=(p,n)=>p[1]*n+p[0],copy=p=>[...p];
function normalize(q){if(!q||!sizes.includes(q.n)||!valid(q.start,q.n)||!valid(q.goal,q.n)||!headings.includes(q.heading)||!(q.goalHeading===null||headings.includes(q.goalHeading))||!Array.isArray(q.walls)||!Array.isArray(q.checkpoints)||q.checkpoints.length>2||q.walls.length>q.n*q.n-2)throw RangeError("maze");
 const n=q.n,walls=q.walls.map(k=>{if(typeof k!=="string"||!/^\d,\d$/.test(k))throw RangeError("wall");const p=k.split(",").map(Number);if(!valid(p,n))throw RangeError("wall");return cellKey(p)}).sort((a,b)=>index(a.split(",").map(Number),n)-index(b.split(",").map(Number),n));
 if(q.checkpoints.some(p=>!valid(p,n)))throw RangeError("checkpoint");const all=[cellKey(q.start),cellKey(q.goal),...walls,...q.checkpoints.map(cellKey)];if(new Set(all).size!==all.length)throw RangeError("overlap");
 return {id:version,topic:"studio",n,start:copy(q.start),goal:copy(q.goal),heading:q.heading,goalHeading:q.goalHeading,walls,checkpoints:q.checkpoints.map(copy),minimum:null};
}
function make(n=5){return normalize({n,start:[0,n-1],goal:[n-1,0],heading:1,goalHeading:null,walls:[],checkpoints:[]})}
function edit(raw,tool,p){const q=normalize(raw);if(!tools.includes(tool)||!valid(p,q.n))return {ok:false,q,reason:"invalid"};const k=cellKey(p),s=cellKey(q.start),g=cellKey(q.goal),w=q.walls.includes(k),c=q.checkpoints.findIndex(a=>cellKey(a)===k),occupied=k===s||k===g||w||c>=0;
 if(tool==="erase"){if(k===s||k===g)return {ok:false,q,reason:"endpoint"};q.walls=q.walls.filter(x=>x!==k);q.checkpoints=q.checkpoints.filter(a=>cellKey(a)!==k)}
 else if(tool==="wall"&&w)q.walls=q.walls.filter(x=>x!==k);
 else if(tool==="checkpoint"&&c>=0)q.checkpoints.splice(c,1);
 else if((tool==="start"&&k===s)||(tool==="goal"&&k===g))return {ok:true,q};
 else if(occupied)return {ok:false,q,reason:"occupied"};
 else if(tool==="start")q.start=copy(p);
 else if(tool==="goal")q.goal=copy(p);
 else if(tool==="wall")q.walls.push(k);
 else if(tool==="checkpoint"){if(q.checkpoints.length>=2)return {ok:false,q,reason:"checkpoint-limit"};q.checkpoints.push(copy(p))}
 return {ok:true,q:normalize(q)}
}
function orient(raw,which,heading){const q=normalize(raw);if(which==="start"&&headings.includes(heading))q.heading=heading;else if(which==="goal"&&(heading===null||headings.includes(heading)))q.goalHeading=heading;else throw RangeError("heading");return normalize(q)}
function check(raw){const q=normalize(raw),solution=P.shortestVia(q);return {solvable:!!solution&&solution.length>0,minimum:solution?.length??null,solution:solution??null}}
function evaluate(raw,program){return P.evaluate(normalize(raw),program)}
// Plain versioned layout code, with only positions, headings, walls and checkpoints.
function encode(raw){const q=normalize(raw),n=q.n,k=p=>String(index(p,n)),list=a=>a.length?a.join(","):"-";return [version,n,k(q.start),k(q.goal),q.heading,q.goalHeading===null?"-":q.goalHeading,list(q.walls.map(w=>k(w.split(",").map(Number)))),list(q.checkpoints.map(k))].join("|")}
function decode(raw){if(typeof raw!=="string"||raw.length>180)throw RangeError("maze code");const parts=raw.trim().split("|");if(parts.length!==8||parts[0]!==version||!["4","5"].includes(parts[1]))throw RangeError("maze code");const n=Number(parts[1]),num=s=>{if(!/^(0|[1-9]\d?)$/.test(s)||Number(s)>=n*n)throw RangeError("maze position");return Number(s)},list=s=>s==="-"?[]:s.split(",").map(t=>point(num(t),n));
 const q=normalize({n,start:point(num(parts[2]),n),goal:point(num(parts[3]),n),heading:num(parts[4]),goalHeading:parts[5]==="-"?null:num(parts[5]),walls:list(parts[6]).map(cellKey),checkpoints:list(parts[7])});return q;
}
// Only a verified maze can produce a worksheet. The question data contains no solution.
function paper(raw,part){if(!["questions","answers"].includes(part))throw RangeError("paper part");const q=normalize(raw),verified=check(q);if(!verified.solvable)return null;const cells=Array.from({length:q.n*q.n},(_,i)=>{const p=point(i,q.n),k=cellKey(p),cp=q.checkpoints.findIndex(c=>cellKey(c)===k);return {x:p[0],y:p[1],kind:k===cellKey(q.start)?"start":k===cellKey(q.goal)?"goal":q.walls.includes(k)?"wall":cp>=0?"checkpoint":"empty",heading:k===cellKey(q.start)?q.heading:k===cellKey(q.goal)?q.goalHeading:null,checkpoint:cp>=0?cp+1:null}});
 const result={part,code:encode(q),n:q.n,cellMM:20,widthMM:q.n*20,cells,checkpoints:q.checkpoints.length,goalHeading:q.goalHeading,slots:limit};
 if(part==="answers"){const replay=evaluate(q,verified.solution);if(!replay.success)throw Error("paper solution");result.minimum=verified.minimum;result.steps=replay.frames.slice(1).map((f,i)=>({number:i+1,command:f.command,x:f.state.x,y:f.state.y,heading:f.state.heading,progress:f.progress}));result.path=replay.frames.map(f=>[f.state.x,f.state.y]);}
 return result
}
return {version,sizes,tools,limit,headings,normalize,make,edit,orient,check,evaluate,encode,decode,paper};
});
