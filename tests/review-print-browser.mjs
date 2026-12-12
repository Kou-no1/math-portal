import test from "node:test";
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile,stat,mkdir,mkdtemp,writeFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {execFileSync} from "node:child_process";
import {resolve,join,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright";
import M from "../admissions/reasoning-model.js";
const root=resolve(fileURLToPath(new URL("../",import.meta.url)));
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8"};
const server=createServer(async(req,res)=>{try{const u=new URL(req.url,"http://localhost"),p=resolve(root,"."+decodeURIComponent(u.pathname));if(p!==root&&!p.startsWith(root+sep)){res.writeHead(403);res.end();return}const s=await stat(p),f=s.isDirectory()?join(p,"index.html"):p;res.writeHead(200,{"Content-Type":types[extname(f)]||"application/octet-stream"});res.end(await readFile(f))}catch{res.writeHead(404);res.end("not found")}});
test("NRP1 all 8 complete A/B × part books render, keep exact content and print to PDF", {timeout:240000},async()=>{
 await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok)});let browser;const exportDir=process.env.NRP1_ARTIFACT_DIR,output=exportDir?resolve(exportDir):await mkdtemp(join(tmpdir(),"nrp1-print-"));await mkdir(output,{recursive:true});const reports=[],problems=[],checklist=["file,page,page_marker,question_ids,visual_review,notes"];
 try{browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:794,height:1123}}),base="http://127.0.0.1:"+server.address().port,errors=[];page.on("pageerror",e=>errors.push(e.message));let total=0;
 for(const form of ["A","B"])for(const part of ["questions","hints","answers","guide"]){
 const sheets=M.reviewBook(form,"all","ten"),ids=sheets.flatMap(s=>s.entries.map(e=>e.question.id));await page.goto(base+"/admissions/reasoning.html?mode=print&pack=review&paperForm="+form+"&paperScope=all&part="+part);await page.locator("#nrx-book").waitFor({state:"visible"});assert.equal(await page.locator("[data-worksheet-id]").count(),12);
 if(part==="guide"){assert.equal(await page.locator(".nrx-paper-guide").count(),12);for(const id of ids)assert.ok((await page.locator("#nrx-book").textContent()).includes(id))}else{assert.deepEqual(await page.locator("[data-paper-question]").evaluateAll(ns=>ns.map(n=>n.dataset.paperQuestion)),ids);assert.equal(await page.locator(".nrx-paper-write").count(),part==="questions"?36:0);assert.equal(await page.locator("#nrx-book .nrx-hint").count(),part==="hints"?72:0);assert.equal(await page.locator("#nrx-book .nrx-explain").count(),part==="answers"?36:0)}
 if(part==="answers"){for(const e of sheets.flatMap(s=>s.entries)){const q=e.question,card=page.locator('[data-paper-question="'+q.id+'"]');assert.equal(await card.locator(".nrx-explain strong").first().textContent(),"答え："+q.answer+(q.unit||""),q.id+" answer and unit");}}
 await page.emulateMedia({media:"print"});assert.equal(await page.locator(".nrx-controls").isVisible(),false);const dim=await page.evaluate(()=>({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(dim.scroll<=dim.w+2,form+" "+part+" print overflow "+JSON.stringify(dim));
 const layout=sheets.flatMap(s=>M.reviewPrintPlan(s,part));assert.deepEqual(await page.locator("[data-paper-page]").evaluateAll(ns=>ns.map(n=>n.dataset.paperPage)),layout.map(p=>p.id));
 const file="NRP1-"+form+"-"+part+".pdf",filepath=join(output,file),buf=await page.pdf({path:filepath,preferCSSPageSize:true,printBackground:true});
 const raw=execFileSync("pdftotext",["-layout","-enc","UTF-8",filepath,"-"],{encoding:"utf8",maxBuffer:8*1024*1024}),pdfPages=raw.split("\f");if(!pdfPages.at(-1).trim())pdfPages.pop();
 const expectedPages=part==="guide"?12:24,failures=[];
 const note=m=>failures.push(m);
 if(pdfPages.length!==expectedPages)note(file+" physical page count expected "+expectedPages+" actual "+pdfPages.length);
 const actualPageMap=pdfPages.map((raw,i)=>{const text=raw.replace(/\s+/g,"");const markers=layout.map(p=>p.id).filter(id=>text.includes(id));const present=ids.filter(id=>text.includes(id));return {page:i+1,markers,questionIds:present}});
 for(const [i,layoutPage] of layout.entries()){const contents=(pdfPages[i]||"").replace(/\s+/g,""),present=layoutPage.entries.map(e=>e.question.id);
 const markerCount=contents.split(layoutPage.id).length-1;if(markerCount<2)note(file+" page "+(i+1)+" missing header/footer marker "+layoutPage.id);
 for(const id of present)if(!contents.includes(id))note(file+" page "+(i+1)+" missing question "+id);
 for(const other of layout.filter(p=>p.id!==layoutPage.id))for(const e of other.entries)if(contents.includes(e.question.id))note(file+" page "+(i+1)+" unexpected question "+e.question.id);
 }
 for(const p of actualPageMap)checklist.push([file,p.page,p.markers.join("|"),p.questionIds.join("|"),"未確認",""].join(","));
 if(failures.length){console.log("NRP1 physical-page audit failures:",JSON.stringify({file,failures,actualPageMap}));problems.push(...failures)}

 if(exportDir){const previewDir=join(output,"grayscale",form+"-"+part);await mkdir(previewDir,{recursive:true});execFileSync("pdftoppm",["-gray","-r","110","-png",filepath,join(previewDir,"page")],{stdio:"ignore",timeout:120000});}
 reports.push({file,form,part,pages:pdfPages.length,expectedPages,bytes:buf.length,checks:failures.length?"failed":"passed",failures,actualPageMap,visualReview:"pending"});
 console.log("NRP1 "+form+" "+part+" pages="+pdfPages.length+" bytes="+buf.length+" physical page audit "+(failures.length?"FAILED":"passed"));total+=pdfPages.length;await page.emulateMedia({media:"screen"});
 }if(exportDir){await writeFile(join(output,"manifest.json"),JSON.stringify({edition:"NRP1.1",sourceHead:process.env.NRP1_SOURCE_HEAD||null,sourceCommit:process.env.GITHUB_SHA||null,runId:process.env.GITHUB_RUN_ID||null,totalPages:total,expectedPages:168,reports,checks:problems.length||errors.length?"failed":"passed",runtimeErrors:errors,visualReview:"pending"},null,2));await writeFile(join(output,"visual-review-checklist.csv"),"\uFEFF"+checklist.join("\r\n")+"\r\n");}console.log("All 8 books rendered; total PDF pages:",total,". Physical page ID audit; visual review pending.");assert.deepEqual(errors,[]);assert.deepEqual(problems,[],"all books must pass exact physical page validation");assert.equal(total,168);
 }finally{await browser?.close();await new Promise(ok=>server.close(ok));if(!exportDir)await rm(output,{recursive:true,force:true})}
});
