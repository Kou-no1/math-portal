import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile,stat,mkdir,writeFile,rm} from "node:fs/promises";
import {resolve,join,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import {chromium} from "playwright";
import GL from "../guide/geometry-lessons-model.js";
import RM from "../ability/robot-maze-model.js";
const root=resolve(fileURLToPath(new URL("../",import.meta.url))),out=resolve(process.env.GEOMETRY_PAPER_OUTPUT||join(root,".geometry-paper")),scratch=join(out,".single-pages");
await mkdir(scratch,{recursive:true});await mkdir(join(out,"grayscale"),{recursive:true});
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json"};
const server=createServer(async(req,res)=>{try{let p=resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));if(p!==root&&!p.startsWith(root+sep))throw Error("scope");if((await stat(p)).isDirectory())p=join(p,"index.html");const data=await readFile(p);res.writeHead(200,{"Content-Type":types[extname(p)]||"application/octet-stream"});res.end(data)}catch{res.writeHead(404);res.end("not found")}});
await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok)});const base="http://127.0.0.1:"+server.address().port;
const run=(cmd,args)=>execFileSync(cmd,args,{encoding:"utf8",maxBuffer:8*1024*1024,timeout:90000}),normalize=s=>s.replace(/\s+/g,""),textPages=file=>{const a=run("pdftotext",["-layout","-enc","UTF-8",file,"-"]).split("\f");if(!a.at(-1).trim())a.pop();return a.map(normalize)};
const hash=b=>createHash("sha256").update(b).digest("hex"),reports=[],checklist=[];let browser;
async function render(page,file,expected){
 await page.evaluate(()=>document.fonts.ready);await page.emulateMedia({media:"print"});
 assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor),"rgb(255, 255, 255)","white paper");
 const b=await page.pdf({path:file,preferCSSPageSize:true,printBackground:true});const a=textPages(file);
 assert.equal(a.length,expected.length,file+" page count");const info=run("pdfinfo",["-f","1","-l",String(expected.length),file]);
 const sizes=[...info.matchAll(/Page(?:\s+\d+)?\s+size:\s+([\d.]+)\s+x\s+([\d.]+)\s+pts/g)];
 assert.equal(sizes.length,expected.length,file+" sizes");assert.ok(sizes.every(x=>Math.abs(+x[1]-595.28)<2&&Math.abs(+x[2]-841.89)<2),file+" A4");
 for(const [i,tokens] of expected.entries())for(const token of tokens)assert.ok(a[i].includes(normalize(token)),file+" page "+(i+1)+" missing "+token);
 await page.emulateMedia({media:"screen"});return b;
}
// Inspect the actual PDF word boxes rather than only the CSS dimensions.
function textBounds(file,expectedPages){
 const xml=run("pdftotext",["-bbox","-enc","UTF-8",file,"-"]);
 const pages=[...xml.matchAll(/<page\s+width="([\d.]+)"\s+height="([\d.]+)"[^>]*>([\s\S]*?)<\/page>/g)];
 assert.equal(pages.length,expectedPages,"PDF word-box page count");
 return pages.map((p,i)=>{
  const w=Number(p[1]),h=Number(p[2]),words=[...p[3].matchAll(/<word\s+xMin="(-?[\d.]+)"\s+yMin="(-?[\d.]+)"\s+xMax="(-?[\d.]+)"\s+yMax="(-?[\d.]+)"/g)];
  assert.ok(words.length,"page "+(i+1)+" has no text boxes");
  const margin=Math.min(...words.map(x=>Math.min(+x[1],+x[2],w-+x[3],h-+x[4])));
  assert.ok(margin>=25,file+" page "+(i+1)+" text margin "+margin+"pt");
  return {page:i+1,words:words.length,minMarginPt:Math.round(margin*100)/100}
 });
}
async function keep(name,kind,ids,extra={}){
 const file=join(out,name+".pdf"),bytes=await readFile(file),pages=textPages(file);assert.equal(pages.length,ids.length);
 const prefix=join(out,"grayscale",name);run("pdftoppm",["-gray","-r","96","-png",file,prefix]);
 const images=[];for(let i=1;i<=ids.length;i++){const pad=String(i).padStart(String(ids.length).length,"0"),path="grayscale/"+name+"-"+pad+".png",data=await readFile(join(out,path));images.push({path,bytes:data.length,sha256:hash(data)});checklist.push([name+".pdf",i,ids[i-1],"未確認",""])}
 reports.push({file:name+".pdf",kind,pages:ids.length,ids,bytes:bytes.length,sha256:hash(bytes),images,textBounds:textBounds(file,ids.length),...extra,humanVisualReview:"pending"});console.log("GP2",name,ids.length,"pages passed");
}
async function scaleCheck(page,figures,scale){
 await page.emulateMedia({media:"print"});
 const dims=await page.locator(figures).evaluateAll(es=>es.map(e=>({actual:e.getBoundingClientRect().width,mm:Number(e.dataset.widthMm)})));
 const rules=await page.locator(scale).evaluateAll(es=>es.map(e=>e.getBoundingClientRect().width));
 assert.ok(dims.length>0&&dims.every(x=>Math.abs(x.actual-x.mm*96/25.4)<1),"figure size");
 assert.equal(rules.length,dims.length);assert.ok(rules.every(w=>Math.abs(w-50*96/25.4)<1),"50mm ruler: "+JSON.stringify(rules));
 await page.emulateMedia({media:"screen"});return dims.map(x=>x.mm);
}
try{
 browser=await chromium.launch({headless:true});const ctx=await browser.newContext({viewport:{width:1280,height:900},locale:"ja-JP"}),page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));page.setDefaultTimeout(8000);
 await page.goto(base+"/guide/geometry-lessons.html");const before=await page.evaluate(()=>JSON.stringify({...localStorage}));
 for(const aim of GL.aims){
  const files=[],ids=[];
  for(const context of GL.contexts)for(const minutes of GL.durations){
   const id="GL1-"+aim.id+"-"+context.id+"-"+minutes,p=GL.plan(aim.id,context.id,minutes);
   await page.goto(base+"/guide/geometry-lessons.html?aim="+aim.id+"&context="+context.id+"&minutes="+minutes);
   await page.locator("#gl-plan-code").waitFor({state:"attached"});assert.equal(await page.locator("#gl-plan-code").textContent(),id);
   assert.deepEqual(await page.locator("[data-gl-part]").evaluateAll(es=>es.map(e=>({kind:e.dataset.glPart,minutes:Number(e.dataset.minutes)}))),p.parts.map(s=>({kind:s.kind,minutes:s.minutes})));
   assert.equal(p.parts.reduce((a,b)=>a+b.minutes,0),minutes);assert.equal(await page.locator(".gl-activity-link").count(),p.parts.filter(x=>x.href).length);
   await page.emulateMedia({media:"print"});assert.ok(await page.locator(".gl-print-notes").isVisible());assert.equal(await page.locator(".gl-print-notes div").count(),2);assert.ok(!await page.locator("#gl-select").isVisible());await page.emulateMedia({media:"screen"});
   const file=join(scratch,id+".pdf");await render(page,file,[[id,p.title,"ねらい","準備","見取り・声かけ","授業・学習のメモ",...p.parts.map(x=>x.title)]]);files.push(file);ids.push(id);
  }
  const name="GL1-"+aim.id;run("pdfunite",[...files,join(out,name+".pdf")]);assert.deepEqual(textPages(join(out,name+".pdf")).map(t=>ids.find(id=>t.includes(id))),ids);await keep(name,"lesson-plans",ids);
 }
 for(const part of ["pack","answers"]){
  await page.goto(base+"/ability/tangram-studio.html?mode=paper&part="+part+"&figure=all");
  await page.locator("[data-ts-sheet]").first().waitFor({state:"visible"});
  if((await page.locator("#ts-mono").getAttribute("aria-pressed"))!=="true")await page.locator("#ts-mono").click();
  assert.equal(await page.locator("#ts-mono").getAttribute("aria-pressed"),"true");
  const data=await page.locator("[data-ts-sheet]").evaluateAll(es=>es.map(e=>({id:e.dataset.tsPaperId,kind:e.dataset.tsSheet,pieces:e.querySelectorAll("[data-ts-paper-piece]").length,outline:e.querySelectorAll("[data-ts-outline]").length})));
  assert.equal(data.length,part==="pack"?9:8);
  if(part==="pack"){assert.equal(data[0].kind,"cut");assert.equal(data[0].pieces,7);assert.ok(data.slice(1).every(x=>x.kind==="questions"&&x.pieces===0&&x.outline>0))}
  else assert.ok(data.every(x=>x.kind==="answers"&&x.pieces===7));
  await page.evaluate(()=>document.body.dataset.tsPrint="paper");const widths=await scaleCheck(page,".ts-paper-figure",".ts-scale-line");
  const name="TS1-"+part+"-mono",ids=data.map(x=>x.kind==="cut"?"cut":x.id);await render(page,join(out,name+".pdf"),data.map(x=>[x.kind==="cut"?"切り取り":x.id,"確認線50mm",x.kind==="cut"?"80mm":x.kind==="answers"?"組み立て見本":"シルエット"]));await keep(name,"tangram",ids,{figureWidthsMM:widths,scaleMM:50});
 }
 const examples=[["4-wall",{...RM.make(4),walls:["1,1","2,1"]}],["5-checkpoints",{...RM.make(5),walls:["1,2","2,2","3,2"],checkpoints:[[4,4],[4,1]],goalHeading:0}]];
 for(const [id,q] of examples){
  const code=RM.encode(q);assert.ok(RM.check(q).solvable);
  await page.goto(base+"/ability/robot-maze.html");await page.locator(".rm-code summary").click();await page.locator("#rm-code-in").fill(code);await page.locator("#rm-load").click();assert.equal(await page.locator("#rm-code-out").inputValue(),code);await page.locator("#rm-paper-open").click();
  for(const part of ["questions","answers"]){
   await page.locator('#rm-paper-parts [data-part="'+part+'"]').click();
   const expected=RM.paper(q,part);assert.equal(await page.locator("[data-rm-paper-cell]").count(),q.n*q.n);assert.equal(await page.locator("[data-rm-paper-slot]").count(),part==="questions"?24:0);assert.equal(await page.locator("[data-rm-paper-step]").count(),part==="answers"?expected.steps.length:0);
   assert.equal(await page.locator(".rm-paper-code").textContent(),"問題コード："+code);await page.emulateMedia({media:"print"});assert.ok(await page.locator(".rm-paper-foot").isVisible()&&await page.locator(".rm-paper-code").isVisible()&&await page.locator(".rm-paper-scale").isVisible());await page.emulateMedia({media:"screen"});const widths=await scaleCheck(page,".rm-paper-board",".rm-paper-scale");assert.deepEqual(widths,[20*q.n]);
   const name="RM2-"+id+"-"+part;await render(page,join(out,name+".pdf"),[[code,"実寸確認：50mm",part==="answers"?"解答の一例":"命令を 書こう"]]);await keep(name,"robot-maze",[code],{part,figureWidthsMM:widths,scaleMM:50});
  }
 }
 assert.equal(await page.evaluate(()=>JSON.stringify({...localStorage})),before);assert.deepEqual(errors,[]);assert.equal(reports.length,14);assert.equal(reports.reduce((n,b)=>n+b.pages,0),85);
 await rm(scratch,{recursive:true,force:true});
 const manifest={version:"GP2",sourceHead:process.env.GEOMETRY_PAPER_HEAD||null,sourceCommit:process.env.GITHUB_SHA||null,runId:process.env.GITHUB_RUN_ID||null,checks:"passed",plans:64,tangramPages:17,mazePages:4,totalPages:85,reports,humanVisualReview:"pending",physicalPrint:"pending",publicationApproved:false};
 await writeFile(join(out,"manifest.json"),JSON.stringify(manifest,null,2)+"\n");const csv=s=>'"'+String(s).replaceAll('"','""')+'"';await writeFile(join(out,"review-checklist.csv"),"\uFEFF"+[["冊子","ページ","識別ID","目視","備考"],...checklist].map(r=>r.map(csv).join(",")).join("\r\n")+"\r\n");console.log("GP2 64 lesson plans + 17 tangram pages + 4 maze pages = 85; physical printing and visual review pending.");
 await ctx.close();
}catch(error){
 // A diagnostic manifest is deliberately not the success manifest required by RC2.
 await writeFile(join(out,"partial-review.json"),JSON.stringify({version:"GP2.1",sourceHead:process.env.GEOMETRY_PAPER_HEAD||null,sourceCommit:process.env.GITHUB_SHA||null,runId:process.env.GITHUB_RUN_ID||null,checks:"failed",completedPages:reports.reduce((n,b)=>n+b.pages,0),reports,error:String(error.message||error).slice(0,2000),publicationApproved:false},null,2)+"\n");
 throw error;
}finally{await browser?.close();await new Promise(ok=>server.close(ok))}
