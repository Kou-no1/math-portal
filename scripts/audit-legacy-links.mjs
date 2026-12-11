import {readFile,writeFile,mkdir} from "node:fs/promises";
import {resolve,join} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
export function auditTargets(c){
 const rows=[];
 for(const g of c.grades){
  if(!Number.isInteger(g.grade)||g.grade<1||g.grade>6||g.repository!=="Kou-no1/math-portal-0"+g.grade)throw Error("invalid source repository");
  for(const q of g.lessons){
   if(!/^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\.html$/.test(q.file))throw Error("unexpected lesson filename "+q.file);
   const url="https://kou-no1.github.io/math-portal-0"+g.grade+"/"+q.file;
   if(q.url!==url||q.grade!==g.grade)throw Error("unexpected lesson URL "+q.id);
   rows.push({id:q.id,grade:g.grade,url});
  }
 }
 if(rows.length!==85||new Set(rows.map(x=>x.url)).size!==85||new Set(rows.map(x=>x.id)).size!==85)throw Error("unexpected inventory");
 return rows
}
export async function checkTarget(item,transport=fetch){
 const start=Date.now();let response;
 try{
  response=await transport(item.url,{method:"GET",redirect:"manual",headers:{Range:"bytes=0-8191",Accept:"text/html"},signal:AbortSignal.timeout(8000)});
  const status=response.status,type=(response.headers.get("content-type")||"").split(";")[0].trim().toLowerCase(),location=response.headers.get("location");
  let result="http-other";
  if(status>=300&&status<400)result="redirect-review";
  else if(status===404||status===410)result="not-found";
  else if(status===429||status===403)result="access-limited";
  else if(status>=500)result="server-error";
  else if(status===200||status===206){
   let prefix="",size=0;
   if(response.body){const reader=response.body.getReader(),decoder=new TextDecoder();try{while(size<8192){const {done,value}=await reader.read();if(done)break;const chunk=value.subarray(0,8192-size);size+=chunk.byteLength;prefix+=decoder.decode(chunk,{stream:true});if(/<!doctype\s+html|<html(?:\s|>)/i.test(prefix))break}}finally{await reader.cancel().catch(()=>{})}}
   result=type==="text/html"&&/<!doctype\s+html|<html(?:\s|>)/i.test(prefix)?"html-reachable":"content-review";
  }
  if(response.body&&!response.body.locked)await response.body.cancel().catch(()=>{});
  return {...item,status,contentType:type,redirect:location||null,result,elapsedMs:Date.now()-start}
 }catch(e){if(response?.body&&!response.body.locked)await response.body.cancel().catch(()=>{});return {...item,status:null,contentType:null,redirect:null,result:"network-unverified",error:String(e.name||"Error"),elapsedMs:Date.now()-start}}
}
async function main(){
 const root=resolve(fileURLToPath(new URL("../",import.meta.url))),out=resolve(process.env.LEGACY_AUDIT_OUTPUT||join(root,".legacy-audit"));
 const c=JSON.parse(await readFile(join(root,"catalog.json"),"utf8")),targets=auditTargets(c),rows=new Array(targets.length);let cursor=0;
 await Promise.all(Array.from({length:5},async()=>{while(cursor<targets.length){const i=cursor++;rows[i]=await checkTarget(targets[i]);console.log(rows[i].id,rows[i].status,rows[i].result)}}));
 const counts={};for(const x of rows)counts[x.result]=(counts[x.result]||0)+1;
 await mkdir(out,{recursive:true});await writeFile(join(out,"legacy-live-audit.json"),JSON.stringify({version:"LA1",checkedAt:new Date().toISOString(),scope:"HTTP response and HTML prefix only; no runtime or rights verification",sourceHead:process.env.LEGACY_AUDIT_HEAD||null,targets:rows.length,counts,publicationApproved:false,rights:"unverified",runtime:"pending",rows},null,2)+"\n");
 const csv=v=>'"'+String(v??"").replaceAll('"','""')+'"';await writeFile(join(out,"legacy-live-audit.csv"),"\uFEFF"+["id,grade,url,http_status,content_type,result,redirect,rights,runtime",...rows.map(x=>[x.id,x.grade,x.url,x.status,x.contentType,x.result,x.redirect,"unverified","pending"].map(csv).join(","))].join("\r\n")+"\r\n");
 console.log("Legacy HTTP audit:",JSON.stringify(counts),"; observations only, no publishing.");
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)await main();
