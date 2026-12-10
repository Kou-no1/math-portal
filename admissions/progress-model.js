(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./model.js'));else root.MathAdmissionProgress=factory(root.MathAdmissions);})(globalThis,function planFactory(M){
 const KEY="math-portal:v1:admissions-progress";
 const statuses=["independent","assisted","review","unanswered"];
 const groups=[
 {label:"数と規則・論理",ids:["divisors","remainders","sequence","cases","ordering","venn","multiple-count","grouped-sequence","lattice-path"]},
 {label:"数量関係と特殊算",ids:["sumdiff","times","ratio","reverse-line","equivalent","crane","age","salt","profit","salt-mix"]},
 {label:"速さ・仕事",ids:["travel","passage","work","stream","clock-angle","newton"]},
 {label:"平面図形",ids:["auxiliary","similarity","area-ratio","sliding-area","rotation-path","similarity-area","trapezoid-cross"]},
 {label:"立体・体積",ids:["painted-cube","prism-cut","water-level","tunnel-volume"]}
 ];
 const mathIds=new Set(M.examTopics.flatMap(t=>M.levels.flatMap(l=>Array.from({length:10},(_,i)=>t.id+":"+l+":"+i))));
 const techIds=new Set(M.techniques.flatMap(t=>M.levels.flatMap(l=>Array.from({length:10},(_,i)=>t.id+":"+l+":"+i))));
 const compoundCount=18,compIds=new Set(Array.from({length:compoundCount},(_,i)=>"C"+String(i+1).padStart(2,"0")));
 const sci=new Map(M.cases.map(c=>[c.id,{numeric:c.questions.filter(q=>!q.rubric).length,rubric:c.questions.filter(q=>q.rubric).reduce((n,q)=>n+q.rubric.length,0)}]));
 const empty=()=>({schemaVersion:1,enabled:false,math:{},technique:{},compound:{},science:{}});
 const kinds=["math","technique","compound","science"];
 const isObj=x=>!!x&&typeof x==="object"&&!Array.isArray(x);
 function valid(kind,id,v){
  if(!isObj(v))return false;
  if(kind==="science"){const s=sci.get(id);return !!s&&Number.isInteger(v.first)&&v.first>=0&&v.first<=s.numeric&&(v.checked===null||Number.isInteger(v.checked)&&v.checked>=0&&v.checked<=s.rubric)}
  const set=kind==="math"?mathIds:kind==="technique"?techIds:kind==="compound"?compIds:null;
  return !!set?.has(id)&&statuses.includes(v.status)&&(kind==="math"?["practice","mixed"].includes(v.source):kind==="technique"?v.source==="technique":v.source==="compound");
 }
 function clean(kind,v){return kind==="science"?{first:v.first,checked:v.checked}:{status:v.status,source:v.source}}
 function parse(raw){
  if(raw==null||raw==="")return empty();let x;try{x=JSON.parse(raw)}catch{return null}
  if(!isObj(x)||x.schemaVersion!==1||typeof x.enabled!=="boolean"||kinds.some(k=>!isObj(x[k])))return null;
  const out=empty();out.enabled=x.enabled;
  for(const kind of kinds)for(const [id,v] of Object.entries(x[kind])){if(!valid(kind,id,v))return null;out[kind][id]=clean(kind,v)}
  return out;
 }
 function record(s,entries){
  if(!s?.enabled||!Array.isArray(entries)||!entries.length||entries.some(e=>!e||!kinds.includes(e.kind)||!valid(e.kind,e.id,e)))return null;
  const next={...s};for(const k of kinds)next[k]={...s[k]};
  for(const e of entries)next[e.kind][e.id]=clean(e.kind,e);
  return next;
 }
 function read(storage){try{return parse(storage.getItem(KEY))}catch{return null}}
 function write(storage,s){try{storage.setItem(KEY,JSON.stringify(s));return true}catch{return false}}
 function save(storage,entries){const s=read(storage),next=record(s,entries);return !!next&&write(storage,next)}
 function summary(s,kind,topic,level=null){
  const map=s?.enabled?s[kind]:{},prefix=topic?topic+":":"";
  const rows=Object.entries(map||{}).filter(([id])=>(!topic||id.startsWith(prefix))&&(!level||id.split(":")[1]===level));
  return {seen:rows.length,independent:rows.filter(([,v])=>v.status==="independent").length,pending:rows.filter(([,v])=>v.status!=="independent").length};
 }
 function mathTask(s,topic,kind="math"){
  const map=s?.enabled?s[kind]:{},all=M.levels.flatMap(level=>Array.from({length:10},(_,i)=>({topic,level,index:i,id:topic+":"+level+":"+i})));
  const pending=all.find(q=>map[q.id]&&map[q.id].status!=="independent");
  // Suggest a new variant before moving up; a small practice target is not a mastery judgment.
  let selected=pending;
  if(!selected){for(const level of M.levels){const rows=all.filter(q=>q.level===level),ind=rows.filter(q=>map[q.id]?.status==="independent").length;if(ind<3){selected=rows.find(q=>!map[q.id])||rows[0];break}}}
  selected=selected||all.find(q=>!map[q.id])||all[0];
  return {...selected,kind,reason:pending?"記録した問題を復習":map[selected.id]?"もう一度確かめる":"新しい練習問題",href:"./?topic="+topic+"&level="+selected.level+"&q="+selected.index+"#"+(kind==="technique"?"technique":"exam")};
 }
 function mathTasks(s,kind="math"){
  const list=kind==="technique"?M.techniques:M.examTopics;
  return list.map(t=>({...mathTask(s,t.id,kind),title:t.title,summary:summary(s,kind,t.id)})).sort((a,b)=>Number(b.summary.pending>0)-Number(a.summary.pending>0)||Number(a.summary.seen>0)-Number(b.summary.seen>0)||a.summary.independent-b.summary.independent);
 }
 function scienceTasks(s){
  const map=s?.enabled?s.science:{};
  return M.cases.map(c=>{const rec=map[c.id],n=sci.get(c.id),pending=!!rec&&(rec.first<n.numeric||rec.checked===null||rec.checked<n.rubric);
   return {id:c.id,title:c.title,kind:"science",record:rec||null,numeric:n.numeric,rubric:n.rubric,pending,reason:pending?"計算・記述を見直す":rec?"資料の読み方をもう一度確かめる":"新しい資料型問題",href:"./?case="+c.id+"#science"};
  }).sort((a,b)=>Number(b.pending)-Number(a.pending)||Number(!!a.record)-Number(!!b.record));
 }
 function plan(s,course,days,minutes){
  if(!["math","science","both"].includes(course)||![3,4,5,6].includes(days)||![15,25,40].includes(minutes))throw RangeError("plan options");
  const maths=mathTasks(s),science=scienceTasks(s),tech=mathTasks(s,"technique"),result=[];let a=0,b=0,c=0;
  for(let i=0;i<days;i++){let task;
   if(course==="science"||course==="both"&&i%2===1)task=science[b++];
   else if(i===0&&course!=="science")task=tech[c++];
   else task=maths[a++];
   result.push({...task,day:i+1,minutes,action:task.kind==="science"?"資料を読み、数値問題と記述を1大問":task.kind==="technique"?"図を作り、解き方を説明する":"1題ずつ解き、解説を読んで類題に挑戦"});
  }
  return result;
 }
 return {KEY,compoundCount,groups,empty,parse,valid,record,read,write,save,summary,mathTask,mathTasks,scienceTasks,plan};
});
