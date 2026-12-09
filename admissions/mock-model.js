(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./model.js'),require('./solution-model.js'));else root.MathMockExam=factory(root.MathAdmissions,root.MathAdmissionSolutions);})(globalThis,function mockFactory(M,S){
 const version="A1",groups=[{name:"数と規則・論理",ids:["divisors","remainders","sequence","cases","ordering","venn"]},{name:"数量関係と特殊算",ids:["sumdiff","times","ratio","reverse-line","equivalent","crane","age","salt"]},{name:"速さ・仕事",ids:["travel","passage","work"]},{name:"平面図形",ids:["auxiliary","similarity","area-ratio","sliding-area","rotation-path"]},{name:"立体・体積",ids:["painted-cube","prism-cut","water-level"]}],levels=["basic","standard","advanced"],times=[20,30,45],formCount=30;
 // A1: frozen topic and level allocation. Future forms must use another version, not reorder A1.
 const counters=new Map(),specs=[];
 for(let f=0;f<formCount;f++){
  const items=[];for(const [g,group] of groups.entries())for(let j=0;j<3;j++){const topic=group.ids[(f*3+j)%group.ids.length],level=levels[(f+j)%3],key=topic+":"+level,index=counters.get(key)||0;if(index>9)throw Error("form overflow");counters.set(key,index+1);items.push({topic,level,index,group:g,id:key+":"+index})}
  // Interleave groups and rotate start positions so category names do not guide solving.
  const ordered=Array.from({length:15},(_,i)=>items[((i+f)%5)*3+(Math.floor(i/5)+f)%3]);specs.push(ordered);
 }
 function validSet(n){return Number.isInteger(n)&&n>=1&&n<=formCount}
 function getForm(n){if(!validSet(n))throw RangeError("form");return specs[n-1].map(s=>({...M.question(s.topic,s.index,s.level),group:s.group,level:s.level}))}
 function label(n){if(!validSet(n))throw RangeError("form");return version+"-"+String(n).padStart(2,"0")}
 function parseSet(raw){const n=Number(raw);return validSet(n)?n:1}
 function parseMinutes(raw){const n=Number(raw);return times.includes(n)?n:30}
 function begin(minutes,wall,mono){if(!times.includes(minutes)||!Number.isFinite(wall)||!Number.isFinite(mono))throw RangeError("clock");return {duration:minutes*60000,wall,mono}}
 function elapsed(clock,wall,mono,previous=0){return Math.min(clock.duration,Math.max(0,previous,wall-clock.wall,mono-clock.mono))}
 function remain(clock,wall,mono,previous=0){return Math.max(0,Math.ceil((clock.duration-elapsed(clock,wall,mono,previous))/1000))}
 function score(rows,answers){
  const details=rows.map(q=>{const raw=String(answers[q.id]??"").trim(),answered=!!raw,valid=!answered||!!M.parseAnswer(raw);return {id:q.id,raw,answered,valid,correct:answered&&valid&&M.correct(raw,q.answer),group:q.group}});
  return {total:rows.length,correct:details.filter(r=>r.correct).length,unanswered:details.filter(r=>!r.answered).length,invalid:details.filter(r=>!r.valid).length,details,groups:groups.map((g,i)=>({name:g.name,total:details.filter(r=>r.group===i).length,correct:details.filter(r=>r.group===i&&r.correct).length}))};
 }
 return {version,groups,times,formCount,validSet,getForm,label,parseSet,parseMinutes,begin,elapsed,remain,score,solution:S.detail};
});
