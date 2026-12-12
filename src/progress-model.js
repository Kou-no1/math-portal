(function(root,factory){const p=factory();if(typeof module==='object'&&module.exports)module.exports=p;else root.MathProgress=p;})(globalThis,function progressFactory(){
 const KEY="math-portal:v1:foundation-progress";
 const empty=()=>({schemaVersion:1,enabled:false,records:{}});
 const indices=a=>[...new Set((Array.isArray(a)?a:[]).filter(x=>Number.isInteger(x)&&x>=0&&x<10))].sort((a,b)=>a-b);
 function parse(raw,ids){
  if(raw===null||raw===undefined||raw==="")return empty();
  let o;try{o=JSON.parse(raw)}catch{return null}
  if(!o||o.schemaVersion!==1||typeof o.enabled!=="boolean"||!o.records||typeof o.records!=="object"||Array.isArray(o.records))return null;
  const records={};for(const id of ids){const r=Object.hasOwn(o.records,id)?o.records[id]:null;if(!r||!Number.isInteger(r.first)||r.first<0||r.first>10||!Array.isArray(r.pending)||!Number.isInteger(r.sessions)||r.sessions<1||r.sessions>9999)continue;records[id]={first:r.first,pending:indices(r.pending),sessions:r.sessions}}
  return {schemaVersion:1,enabled:o.enabled,records};
 }
 function record(state,id,ids,result){
  if(!state?.enabled||!ids.includes(id))return state;
  const previous=state.records[id];
  let next;
  if(result.kind==="full"){
   if(!Number.isInteger(result.first)||result.first<0||result.first>10||indices(result.missed).length!==10-result.first)return state;
   next={first:result.first,pending:indices(result.missed),sessions:Math.min(9999,(previous?.sessions||0)+1)}
  }else if(result.kind==="review"&&previous){
   const queue=indices(result.queue),missed=indices(result.missed);
   if(!queue.length||queue.some(x=>!previous.pending.includes(x))||missed.some(x=>!queue.includes(x)))return state;
   next={...previous,pending:previous.pending.filter(x=>!queue.includes(x)||missed.includes(x))}
  }else return state;
  return {...state,records:{...state.records,[id]:next}}
 }
 function summary(units,state){
  const rec=state?.enabled?state.records:{},completed=units.filter(u=>!!rec[u.id]).length,review=units.filter(u=>rec[u.id]?.pending.length>0).length;
  const recommended=units.find(u=>rec[u.id]?.pending.length>0)||units.find(u=>!rec[u.id])||units[0]||null;
  return {total:units.length,completed,review,recommended:recommended?.id||null};
 }
 function read(storage,ids){try{return parse(storage.getItem(KEY),ids)}catch{return null}}
 function write(storage,value){try{storage.setItem(KEY,JSON.stringify(value));return true}catch{return false}}
 return {KEY,empty,indices,parse,record,summary,read,write};
});
