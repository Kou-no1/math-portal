(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("./robot-route-model.js"));else root.MathRobotRoutePlus=factory(root.MathRobotRoute)})(globalThis,function(R){
"use strict";if(!R)throw Error("RR1 required");
const version="RR2",perTopic=8,times=[2,3,4],maxBody=5,limit=R.limit,commands=R.commands.slice(),topics=[
{id:"repeat",title:"くりかえし",desc:"同じ 命令の まとまりを 何度も 使う"},
{id:"shortest",title:"いちばん 短い 命令",desc:"前進と回転の回数を合わせて少なくする"},
{id:"waypoint",title:"じゅんばんに 通る",desc:"①、②を 通ってから ゴールへ"}];
const repeatSpecs=[
[[0,2],1,["F"],4],[[2,4],0,["F"],4],[[0,4],1,["F","L","F","R"],3],[[0,4],0,["F","R","F","L"],4],[[4,0],3,["F","L","F","R"],3],[[4,0],2,["F","R","F","L"],4],[[0,4],1,["F","F","L","F","R"],2],[[4,4],0,["F","F","L","F","R"],2]];
const checkpoints=[[[0,4],[4,4]],[[2,4],[4,2]],[[4,2],[2,4]],[[4,4],[0,3]],[[0,4],[4,4]],[[0,4],[0,0]],[[0,0],[0,4]],[[2,0],[2,4]]];
const block=(body,count)=>({times:count,body:[...body]});
function flatten(program){if(!Array.isArray(program)||program.length>limit)throw RangeError("program");const flat=[],sources=[];let repeated=false;
 for(const [i,b] of program.entries()){if(commands.includes(b)){flat.push(b);sources.push({block:i,iteration:1,bodyIndex:0,times:1})}
 else{if(!b||typeof b!=="object"||!times.includes(b.times)||!Array.isArray(b.body)||b.body.length<1||b.body.length>maxBody||b.body.some(c=>!commands.includes(c)))throw RangeError("repeat block");repeated=true;for(let iteration=1;iteration<=b.times;iteration++)for(const [j,c] of b.body.entries()){flat.push(c);sources.push({block:i,iteration,bodyIndex:j,times:b.times})}}if(flat.length>limit)throw RangeError("expanded limit")}
 return {flat,sources,repeated,cards:program.length};
}
function nextCheckpoint(q,state,progress){const p=q.checkpoints[progress];return p&&state.x===p[0]&&state.y===p[1]?progress+1:progress}
function shortestVia(q){const start=R.startState(q),queue=[{state:start,progress:nextCheckpoint(q,start,0),program:[]}],key=(s,p)=>[s.x,s.y,s.heading,p].join(","),seen=new Set([key(start,queue[0].progress)]);
 for(let i=0;i<queue.length;i++){const {state,progress,program}=queue[i];if(R.atGoal(q,state)&&progress===q.checkpoints.length)return program;if(program.length>=limit)continue;for(const c of commands){const r=R.advance(q,state,c);if(r.error)continue;const p=nextCheckpoint(q,r.state,progress),k=key(r.state,p);if(seen.has(k))continue;seen.add(k);queue.push({state:r.state,progress:p,program:[...program,c]})}}return null}
function evaluate(q,program){const e=flatten(program);if(q.topic!=="repeat"&&e.repeated)throw RangeError("repeat mode only");const r=R.simulate(q,e.flat);let progress=0;const frames=r.frames.map((f,i)=>{if(!f.error)progress=nextCheckpoint(q,f.state,progress);return {...f,progress,source:i?e.sources[i-1]:null}});const checks={goal:r.success,repeat:q.topic!=="repeat"||e.repeated,shortest:q.topic!=="shortest"||e.flat.length===q.minimum,waypoint:progress===q.checkpoints.length};
 const success=Object.values(checks).every(Boolean);return {...r,...e,frames,progress,checks,success};
}
function question(topic,index){if(!topics.some(t=>t.id===topic)||!Number.isInteger(index)||index<0||index>=perTopic)throw RangeError("advanced question");const id=version+"-"+topic+"-"+(index+1);let q,solution;
 if(topic==="repeat"){const [start,heading,body,count]=repeatSpecs[index],base={id,topic,index,n:5,start:[...start],heading,goal:[4,4],goalHeading:null,walls:[],checkpoints:[],minimum:null},p=[block(body,count)],expanded=flatten(p).flat,r=R.simulate(base,expanded);if(r.error)throw Error("repeat map "+id);q={...base,goal:[r.state.x,r.state.y],goalHeading:r.state.heading};solution=p}
 else{const base=R.question(topic==="shortest"?3:2,index);q={...base,id,topic,index,sourceId:base.id,checkpoints:topic==="waypoint"?checkpoints[index].map(p=>[...p]):[],minimum:null};if(q.checkpoints.some(p=>p.join(",")===q.start.join(",")||p.join(",")===q.goal.join(",")||q.walls.includes(p.join(","))))throw Error("checkpoint "+id);solution=shortestVia(q);if(topic==="shortest")q.minimum=solution?.length??null}
 if(!solution||!solution.length||!evaluate(q,solution).success)throw Error("invalid "+id);return {...q,solution}
}
function parseTopic(raw){return topics.some(t=>t.id===raw)?raw:"repeat"}
return {version,perTopic,times,maxBody,limit,commands,topics,block,flatten,nextCheckpoint,shortestVia,evaluate,question,parseTopic};
});
