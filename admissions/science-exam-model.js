(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./model.js'),require('./solution-model.js'),require('./mock-model.js'));else root.MathScienceExam=factory(root.MathAdmissions,root.MathAdmissionSolutions,root.MathMockExam);})(globalThis,function scienceExamFactory(M,S,T){
 // B1 is a fixed allocation of existing case IDs. Do not reorder these forms.
 const forms=[["buoyancy","solubility","shadow"],["crystal-recovery","plant","spring-scale"],["transpiration","cooling","sediment"],["strata","water-filter","electric"],["dew-point","pendulum","rain"],["solar-plan","electromagnet","germination"]];
 const version="B1",times=[20,30,45],formCount=forms.length;
 const validSet=n=>Number.isInteger(n)&&n>=1&&n<=formCount;
 function getForm(n){if(!validSet(n))throw RangeError("form");return forms[n-1].map(id=>{const c=M.cases.find(c=>c.id===id);if(!c)throw Error("missing case "+id);return {...c,category:M.scienceCategory(id),questions:c.questions.map((q,i)=>({...q,id:id+":"+i,caseId:id,index:i,written:!!q.rubric}))}})}
 function label(n){if(!validSet(n))throw RangeError("form");return version+"-"+String(n).padStart(2,"0")}
 function parseSet(raw){const n=Number(raw);return validSet(n)?n:1}
 function parseMinutes(raw){const n=Number(raw);return times.includes(n)?n:45}
 function stats(form){const rows=form.flatMap(c=>c.questions);return {total:rows.length,numeric:rows.filter(q=>!q.written).length,written:rows.filter(q=>q.written).length,criteria:rows.filter(q=>q.written).reduce((n,q)=>n+q.rubric.length,0),multi:form.filter(c=>c.materials?.length>0).length}}
 function score(form,answers){
  const cases=form.map(c=>{const details=c.questions.map(q=>{const raw=String(answers[q.id]??"").trim(),answered=!!raw,valid=q.written||!answered||!!M.parseAnswer(raw);return {id:q.id,written:q.written,raw,answered,valid,correct:q.written?null:answered&&valid&&M.correct(raw,q.answer)}});return {id:c.id,details,numeric:details.filter(d=>!d.written).length,correct:details.filter(d=>d.correct===true).length,writtenAnswered:details.filter(d=>d.written&&d.answered).length}});
  const details=cases.flatMap(c=>c.details);return {cases,details,numericCorrect:details.filter(d=>d.correct===true).length,numericTotal:details.filter(d=>!d.written).length,numericBlank:details.filter(d=>!d.written&&!d.answered).length,invalid:details.filter(d=>!d.valid).length,writtenAnswered:details.filter(d=>d.written&&d.answered).length,writtenTotal:details.filter(d=>d.written).length};
 }
 function selfCheck(form,result,marks){
  const rows=form.flatMap(c=>c.questions).filter(q=>q.written).map(q=>{const detail=result.details.find(d=>d.id===q.id),mark=Object.hasOwn(marks,q.id)?marks[q.id]:null,total=q.rubric.length;if(!detail?.answered||!Array.isArray(mark)||mark.some(i=>!Number.isInteger(i)||i<0||i>=total)||new Set(mark).size!==mark.length)return {id:q.id,checked:null,total};return {id:q.id,checked:mark.length,total}});
  return {rows,assessed:rows.filter(r=>r.checked!==null).length,checked:rows.reduce((s,r)=>s+(r.checked??0),0),assessedCriteria:rows.filter(r=>r.checked!==null).reduce((s,r)=>s+r.total,0)};
 }
 return {version,formCount,validSet,getForm,label,parseSet,parseMinutes,times,stats,score,selfCheck,begin:T.begin,elapsed:T.elapsed,remain:T.remain,guide:S.writtenGuide};
});
