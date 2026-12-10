(function(root,factory){const model=factory();if(typeof module==='object'&&module.exports)module.exports=model;else root.MathPortalModel=model;})(globalThis,function modelFactory(){
 function parseRoute(hash,pathIds,topicIds){
  const h=String(hash||"").replace(/^#/,"");
  if(/^grade-[1-6]$/.test(h))return {type:"grade",value:h.slice(6)};
  if(h.startsWith("topic-")&&topicIds.includes(h.slice(6)))return {type:"topic",value:h.slice(6)};
  if(h==="map")return {type:"map",value:""};
  if(["home-find","home-basics","home-geometry","home-reasoning","home-exams","home-paper"].includes(h))return {type:"home",value:h};
  if(h.startsWith("path-")&&pathIds.includes(h.slice(5)))return {type:"path",value:h.slice(5)};
  if(h.startsWith("search=")){try{const value=decodeURIComponent(h.slice(7)).trim().slice(0,80);if(value)return {type:"search",value}}catch{}}
  return {type:"home",value:""};
 }
 function parseMarks(raw,validIds){
  try{const x=JSON.parse(raw||"null");if(x?.schemaVersion!==1||!Array.isArray(x.ids))return [];const valid=new Set(validIds);return [...new Set(x.ids.filter(id=>typeof id==="string"&&valid.has(id)))].sort()}catch{return []}
 }
 function updateMarks(marks,id,checked,validIds){
  if(!validIds.includes(id))return [...marks];
  const s=new Set(marks);if(checked)s.add(id);else s.delete(id);return [...s].sort();
 }
 function validatePaths(c){
  const lessons=c.grades.flatMap(g=>g.lessons),byId=new Map(lessons.map(l=>[l.id,l]));
  const errors=[],covered=new Set(),ids=new Set();
  for(const p of c.learningPaths||[]){
   if(!/^[a-z][a-z-]*$/.test(p.id)||ids.has(p.id))errors.push("invalid path id: "+p.id);
   ids.add(p.id);if(!p.title||!p.preview||!p.description||!Array.isArray(p.steps)||p.steps.length<2){errors.push("invalid path: "+p.id);continue}
   const seen=new Set();let grade=0;
   for(const id of p.steps){
    const l=byId.get(id);if(!l){errors.push("unknown lesson: "+id);continue}
    if(seen.has(id))errors.push("duplicate step: "+id);
    if(l.grade<grade)errors.push("grade order: "+p.id+" "+id);
    grade=l.grade;seen.add(id);covered.add(id);
   }
  }
  for(const l of lessons)if(!covered.has(l.id))errors.push("uncovered lesson: "+l.id);
  return {errors,covered:covered.size,pathCount:ids.size,stepCount:(c.learningPaths||[]).reduce((n,p)=>n+p.steps.length,0)};
 }
 const grades=(function gradeHelpers(){
 function parseGrade(raw){try{const x=JSON.parse(raw||"null");return x?.schemaVersion===1&&Number.isInteger(x.grade)&&x.grade>=1&&x.grade<=6?x.grade:null}catch{return null}}
 function recommendation(ids,marks){if(!Array.isArray(ids)||ids.length===0)return null;const checked=new Set(marks);return ids.find(x=>!checked.has(x))||ids[0]}
 return {parseGrade,recommendation};
})();
 return {...grades,parseRoute,parseMarks,updateMarks,validatePaths};
});
