import test from "node:test";
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile,stat} from "node:fs/promises";
import {resolve,join,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright";
import M from "../admissions/reasoning-model.js";
const root=resolve(fileURLToPath(new URL("../",import.meta.url)));
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8"};
const server=createServer(async(req,res)=>{try{const u=new URL(req.url,"http://localhost"),p=resolve(root,"."+decodeURIComponent(u.pathname));if(p!==root&&!p.startsWith(root+sep)){res.writeHead(403);res.end();return}const s=await stat(p),f=s.isDirectory()?join(p,"index.html"):p;res.writeHead(200,{"Content-Type":types[extname(f)]||"application/octet-stream"});res.end(await readFile(f))}catch{res.writeHead(404);res.end("not found")}});
test("NRP1 all 8 complete A/B × part books render, keep exact content and print to PDF", {timeout:240000},async()=>{
 await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok)});let browser;
 try{browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:794,height:1123}}),base="http://127.0.0.1:"+server.address().port,errors=[];page.on("pageerror",e=>errors.push(e.message));let total=0;
 for(const form of ["A","B"])for(const part of ["questions","hints","answers","guide"]){
 const sheets=M.reviewBook(form,"all","ten"),ids=sheets.flatMap(s=>s.entries.map(e=>e.question.id));await page.goto(base+"/admissions/reasoning.html?mode=print&pack=review&paperForm="+form+"&paperScope=all&part="+part);await page.locator("#nrx-book").waitFor({state:"visible"});assert.equal(await page.locator("[data-worksheet-id]").count(),12);
 if(part==="guide"){assert.equal(await page.locator(".nrx-paper-guide").count(),12);for(const id of ids)assert.ok((await page.locator("#nrx-book").textContent()).includes(id))}else{assert.deepEqual(await page.locator("[data-paper-question]").evaluateAll(ns=>ns.map(n=>n.dataset.paperQuestion)),ids);assert.equal(await page.locator(".nrx-paper-write").count(),part==="questions"?36:0);assert.equal(await page.locator("#nrx-book .nrx-hint").count(),part==="hints"?72:0);assert.equal(await page.locator("#nrx-book .nrx-explain").count(),part==="answers"?36:0)}
 await page.emulateMedia({media:"print"});assert.equal(await page.locator(".nrx-controls").isVisible(),false);const dim=await page.evaluate(()=>({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(dim.scroll<=dim.w+2,form+" "+part+" print overflow "+JSON.stringify(dim));
 const buf=await page.pdf({preferCSSPageSize:true,printBackground:true});const pages=(Buffer.from(buf).toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length;assert.ok(pages>=12&&pages<=48,form+" "+part+" unexpected pages "+pages);console.log("NRP1 "+form+" "+part+" pages="+pages+" bytes="+buf.length);total+=pages;await page.emulateMedia({media:"screen"});
 }assert.deepEqual(errors,[]);console.log("All 8 books rendered; total PDF pages:",total,". Automated print check, not human visual review.");
 }finally{await browser?.close();await new Promise(ok=>server.close(ok))}
});
