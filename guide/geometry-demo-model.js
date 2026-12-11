(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory(require("../ability/shape-start-model.js"),require("../ability/shape-workshop-model.js"),require("../ability/direction-lab-model.js"),require("../ability/robot-route-model.js"));else root.MathGeometryDemo=factory(root.MathShapeStart,root.MathShapeWorkshop,root.MathDirectionLab,root.MathRobotRoute)})(globalThis,function(S,W,D,R){
"use strict";if(!S||!W||!D||!R)throw Error("geometry models required");
const version="GD1",levels=[1,2],perLevel=8,topics=[{id:"path",title:"やじるし みち",icon:"→↓→"},{id:"relative",title:"ロボットの 左・右",icon:"↑ ↔"},{id:"viewpoint",title:"見る ばしょ",icon:"★ ↻"},{id:"turn",title:"回転",icon:"↻"},{id:"mirror",title:"反転",icon:"⇄"},{id:"view",title:"積み木の 見え方",icon:"▣"},{id:"assemble",title:"形を 合わせる",icon:"▦＋▦"},{id:"robot",title:"命令で ゴール",icon:"↑ ★"}];
const fromAim={position:"path",direction:"relative",transform:"turn",compose:"assemble",solid:"view",route:"robot",create:"assemble"};
function scene(topic,level,index){if(!topics.some(t=>t.id===topic)||!levels.includes(level)||!Number.isInteger(index)||index<0||index>=perLevel)throw RangeError("demo scene");let q,frames,question;
 if(["path","turn","mirror","view"].includes(topic)){q=S.question(topic,level,index);question=q.prompt;if(topic==="path")frames=Array.from({length:q.steps.length+1},(_,i)=>S.positionGuide(q,i));else if(topic==="view")frames=Array.from({length:q.n+1},(_,i)=>S.projectionFrame(q,i));else frames=Array.from({length:5},(_,i)=>S.transformationFrame(q,i))}
 else if(topic==="relative"||topic==="viewpoint"){q=D.question(topic,level,index);question=q.prompt;frames=topic==="relative"?q.path.map((p,i)=>({point:p,path:q.path.slice(0,i+1)})):[{point:q.star,side:q.side},{point:q.target,side:"front"}]}
 else if(topic==="assemble"){q=W.question("assemble",level,index);question="2つの パーツで 点線の 形を 作ろう";frames=W.frames(q)}
 else{q=R.question(level,index);question="ロボットを ゴールに つれていこう";frames=R.simulate(q,q.solution).frames}
 return {topic,level,index,sourceId:q.id,q,frames,question,last:frames.length-1};
}
function parseTopic(v){return topics.some(t=>t.id===v)?v:"path"}function parseLevel(v){return Number(v)===2?2:1}function parseIndex(v){const i=Number(v);return Number.isInteger(i)&&i>=1&&i<=8?i-1:0}
function caption(s,stage){if(!Number.isInteger(stage)||stage<0||stage>s.last)throw RangeError("stage");const q=s.q,f=s.frames[stage];if(stage===0)return "予想しよう！";let label;
 if(s.topic==="path")label=S.directionNames[f.direction]+"へ 1マス";
 else if(s.topic==="relative")label=D.relativeNames[q.direction]+"へ "+stage+" / "+q.count+" マス";
 else if(s.topic==="viewpoint")label="見る人を 下に そろえる";
 else if(s.topic==="turn")label=Math.abs(f.angle)+"° "+(f.angle<0?"左":"右")+"へ 回転";
 else if(s.topic==="mirror")label=stage===2?"横から見た投影は 線になる":stage===4?"折り返した 形":"折り目を 軸に うら返す";
 else if(s.topic==="view")label=stage+"列目｜いちばん 高い "+f.column.max+" 個ぶん";
 else if(s.topic==="assemble")label=f.label;
 else label=R.labels[f.command];
 return label+(stage===s.last?"｜確かめ完了":"");
}
return {version,levels,perLevel,topics,fromAim,scene,caption,parseTopic,parseLevel,parseIndex};
});
