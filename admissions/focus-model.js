(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./model.js'),require('./progress-model.js'));else root.MathAdmissionFocus=factory(root.MathAdmissions,root.MathAdmissionProgress);})(globalThis,function focusFactory(M,P){
 const topicSet=new Set(M.examTopics.map(t=>t.id)),levels=M.levels,counts=[5,10];
 function question(id){const m=/^([a-z-]+):(basic|standard|advanced):([0-9])$/.exec(id);return m&&topicSet.has(m[1])?M.question(m[1],Number(m[3]),m[2]):null}
 function source(s){return s?.enabled?s.math:{}}
 function pending(s,topic=null){const data=source(s);return Object.keys(data).filter(id=>data[id].status!=="independent").map(question).filter(q=>q&&(!topic||q.topic===topic))}
 function random(seed){if(!Number.isSafeInteger(seed)||seed<1||seed>4294967295)throw RangeError("seed");let s=seed>>>0;return max=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return Math.floor(((t^(t>>>14))>>>0)/4294967296*max)}}
 function shuffle(a,r){const out=[...a];for(let i=out.length-1;i>0;i--){const j=r(i+1);[out[i],out[j]]=[out[j],out[i]]}return out}
 function spread(rows,count,r){
  const groups=new Map();for(const q of shuffle(rows,r)){if(!groups.has(q.topic))groups.set(q.topic,[]);groups.get(q.topic).push(q)}
  const result=[],ids=new Set(),prompts=new Set();
  while(result.length<count&&[...groups.values()].some(g=>g.length)){for(const g of groups.values()){while(g.length){const q=g.pop();if(ids.has(q.id)||prompts.has(q.prompt))continue;ids.add(q.id);prompts.add(q.prompt);result.push(q);break}if(result.length===count)break}}
  return result;
 }
 function variants(s,targets,count,seed,exclude=[]){
  if(!Number.isInteger(count)||count<1||count>15)throw RangeError("count");
  const r=random(seed),seen=new Set(),pairs=new Map(),pool=[];
  // Exclude all recorded problem text and every problem from the just-completed session.
  for(const id of Object.keys(source(s))){const q=question(id);if(q)seen.add(q.prompt)}
  for(const q of [...targets,...exclude])if(q?.prompt)seen.add(q.prompt);
  for(const t of targets){if(!t||!topicSet.has(t.topic))continue;const level=t.level||String(t.id||"").split(":")[1];if(!levels.includes(level))continue;pairs.set(t.topic+":"+level,{topic:t.topic,level})}
  for(const {topic,level} of pairs.values())for(let i=0;i<10;i++){const q=M.question(topic,i,level);if(!seen.has(q.prompt))pool.push(q)}
  return spread(pool,count,r);
 }
 function generate(s,{strategy,topic=null,level="basic",count=5,seed,exclude=[]}){
  if(!["retry","variant","manual"].includes(strategy)||!counts.includes(count)||!levels.includes(level)||topic!==null&&!topicSet.has(topic))throw RangeError("focus settings");
  const r=random(seed),targets=pending(s,topic);
  if(strategy==="retry")return spread(targets,count,r);
  if(strategy==="variant")return variants(s,targets,count,seed,exclude);
  // Explicitly chosen topic, not described as a diagnosed weakness.
  if(!topic)return [];
  return variants(s,[{topic,level}],count,seed,exclude);
 }
 function fromResult(s,rows,details,count,seed){
  const missed=new Set(details.filter(d=>!d.correct||d.hinted).map(d=>d.id)),targets=rows.filter(q=>missed.has(q.id)&&!q.compound&&question(q.id));
  return variants(s,targets,Math.min(15,count),seed,rows);
 }
 function distribution(map){
  const values=Object.values(map||{});return {recorded:values.length,independent:values.filter(v=>v.status==="independent").length,assisted:values.filter(v=>v.status==="assisted").length,review:values.filter(v=>v.status==="review").length,unanswered:values.filter(v=>v.status==="unanswered").length};
 }
 function parent(s){
  const active=s?.enabled===true;const m=active?s.math:{},t=active?s.technique:{},c=active?s.compound:{},sci=active?s.science:{};
  const math=M.examTopics.map(topic=>({id:topic.id,title:topic.title,...distribution(Object.fromEntries(Object.entries(m).filter(([id])=>id.startsWith(topic.id+":"))))}));
  const groups=P.groups.map(g=>({name:g.label,topics:g.ids.length,...distribution(Object.fromEntries(Object.entries(m).filter(([id])=>g.ids.includes(id.split(":")[0]))))}));
  const science=M.cases.map(c=>{const n=c.questions.filter(q=>!q.rubric).length,r=c.questions.filter(q=>q.rubric).reduce((x,q)=>x+q.rubric.length,0),record=sci[c.id]||null;return {id:c.id,title:c.title,numeric:n,rubric:r,record,pending:!!record&&(record.first<n||record.checked===null||record.checked<r)}});
  const pendingTopics=math.filter(t=>t.assisted+t.review+t.unanswered>0).sort((a,b)=>(b.assisted+b.review+b.unanswered)-(a.assisted+a.review+a.unanswered));
  return {active,available:s!==null,math:distribution(m),technique:distribution(t),compound:distribution(c),groups,topics:math,pendingTopics,science,scienceRecorded:science.filter(c=>c.record).length,sciencePending:science.filter(c=>c.pending).length};
 }
 return {question,pending,generate,variants,fromResult,distribution,parent,counts};
});
