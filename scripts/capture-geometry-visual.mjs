import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile,stat,mkdir,writeFile} from "node:fs/promises";
import {resolve,join,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import {chromium} from "playwright";
const root=resolve(fileURLToPath(new URL("../",import.meta.url))),out=resolve(process.env.GEOMETRY_VISUAL_OUTPUT||join(root,".geometry-visual"));
await mkdir(out,{recursive:true});
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml"};
const server=createServer(async(req,res)=>{try{let path=resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));if(path!==root&&!path.startsWith(root+sep))throw Error("scope");if((await stat(path)).isDirectory())path=join(path,"index.html");res.writeHead(200,{"Content-Type":types[extname(path)]||"application/octet-stream"});res.end(await readFile(path))}catch{res.writeHead(404);res.end("not found")}});
await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok)});const base="http://127.0.0.1:"+server.address().port;
const scenes=[
 {id:"geometry-guide",path:"/guide/#guide-geometry",target:"#guide-geometry",link:null,start:null},
 {id:"shape-start",path:"/ability/shape-start.html?topic=turn&level=2",target:"#sf-work",link:"かたちの基礎ラボ",start:"#sf-start"},
 {id:"shape-workshop",path:"/ability/shape-workshop.html?topic=assemble&level=2",target:"#swk-work",link:"かたちの工房",start:"#swk-start"},
 {id:"tangram-puzzle",path:"/ability/shape-puzzle.html?topic=tangram-figures&level=2",target:"#sp-work",link:"かたちのパズル",start:"#sp-start"},
 {id:"tangram-studio",path:"/ability/tangram-studio.html",target:"#ts-free",link:"タングラム自由工房",start:null},
 {id:"tangram-paper",path:"/ability/tangram-studio.html?mode=paper",target:"#ts-paper",link:"紙のタングラム",start:null}
],widths=[320,390,1280],rows=[];let browser;
try{
 browser=await chromium.launch({headless:true});
 const ctx=await browser.newContext({viewport:{width:1280,height:900},locale:"ja-JP",deviceScaleFactor:1}),page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));page.setDefaultTimeout(8000);
 await page.goto(base+"/guide/#guide-geometry");const initial=await page.evaluate(()=>JSON.stringify({...localStorage}));
 for(const [name,selector] of [["かたちの基礎ラボ","#sf-start"],["かたちの工房","#swk-start"],["かたちのパズル","#sp-start"],["タングラム自由工房","#ts-board svg"],["紙のタングラム","#ts-paper"],["図形類題・図解プリント","#gc-practice-start"]]){
  await page.goto(base+"/guide/#guide-geometry");const link=page.locator("#guide-geometry").getByRole("link",{name,exact:true});await link.focus();await page.keyboard.press("Enter");await page.locator(selector).first().waitFor({state:"visible"});
 }
 for(const width of widths){await page.setViewportSize({width,height:900});
  for(const s of scenes){await page.goto(base+s.path);if(s.start)await page.locator(s.start).click();const target=page.locator(s.target);await target.waitFor({state:"visible"});await page.evaluate(()=>document.fonts.ready);
   const dims=await page.evaluate(()=>({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(dims.scroll<=dims.w+2,s.id+" "+width+" overflow "+JSON.stringify(dims));
   if(s.id==="geometry-guide"){assert.equal(await page.locator("[data-geometry-choice]").count(),6);const sizes=await page.locator("[data-geometry-choice]").evaluateAll(es=>es.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})));assert.ok(sizes.every(d=>d.w>=48&&d.h>=48));}
   if(s.id==="tangram-puzzle"||s.id==="tangram-studio"){const pre=s.id==="tangram-puzzle"?"sp":"ts",control=page.locator("#"+pre+"-pieces [data-value='5']");await control.focus();await page.keyboard.press("Enter");assert.equal(await page.locator("#"+pre+"-pieces [data-value='5']").getAttribute("aria-pressed"),"true");assert.equal(await page.evaluate(()=>document.activeElement.dataset.value),"5");const turn=page.locator('[data-'+pre+'-turn="1"]');await turn.focus();await page.keyboard.press("Enter");assert.ok((await page.locator("#"+pre+"-status").textContent()).includes("45°"));const undo=page.locator("#"+pre+"-undo");await undo.focus();await page.keyboard.press("Enter");assert.ok((await page.locator("#"+pre+"-status").textContent()).includes("0°"));const sizes=await page.locator("#"+pre+"-pieces button,[data-"+pre+"-move],[data-"+pre+"-turn]").evaluateAll(es=>es.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})));assert.ok(sizes.every(d=>d.w>=44&&d.h>=48),pre+" controls "+width);}
   if(s.id==="tangram-paper"){assert.equal(await page.locator("[data-ts-paper-piece]").count(),7);}
   const pre=({"shape-workshop":"swk","tangram-puzzle":"sp","tangram-studio":"ts"})[s.id];let controlLayout=null;
   if(pre){controlLayout=await page.evaluate(k=>{const r=s=>document.querySelector(s).getBoundingClientRect(),board=r("#"+k+"-board"),ctrl=r(".shape-manip-tools"),up=r('[data-'+k+'-move="up"]'),down=r('[data-'+k+'-move="down"]'),left=r('[data-'+k+'-move="left"]'),right=r('[data-'+k+'-move="right"]'),pieces=[...document.querySelectorAll("#"+k+"-pieces button")].map(b=>({label:b.getAttribute("aria-label"),y:b.getBoundingClientRect().y,w:b.getBoundingClientRect().width,h:b.getBoundingClientRect().height}));return {boardWidth:Math.round(board.width),boardRight:board.right,boardBottom:board.bottom,controlLeft:ctrl.left,controlTop:ctrl.top,upY:up.y,downY:down.y,leftY:left.y,rightY:right.y,pieceRows:new Set(pieces.map(p=>Math.round(p.y))).size,pieces}},pre);
   const x=controlLayout;const history=await page.evaluate(k=>{const b=document.querySelector("#"+k+"-board").getBoundingClientRect(),u=document.querySelector("#"+k+"-undo").getBoundingClientRect(),reset=document.querySelector("#"+k+"-reset").getBoundingClientRect();return {undoDistance:Math.round(u.top-b.bottom),undoWidth:Math.round(u.width),undoHeight:Math.round(u.height),resetY:reset.y,undoY:u.y}},pre);assert.ok(history.undoDistance>=0&&history.undoDistance<120&&history.undoWidth>=44&&history.undoHeight>=48&&Math.abs(history.resetY-history.undoY)<2,pre+" nearby history controls");controlLayout.history=history;assert.ok(Math.abs(x.downY-x.leftY)<2&&Math.abs(x.downY-x.rightY)<2&&x.upY<x.downY,pre+" compact directional pad "+width);
   if(width===1280)assert.ok(x.controlLeft>=x.boardRight-2,pre+" desktop side by side");
   else{assert.ok(x.controlTop>=x.boardBottom,pre+" mobile control order");assert.ok(x.boardWidth>=width-90,pre+" board readable");if(pre!=="swk"){assert.equal(x.pieceRows,2,pre+" two numbered rows");assert.ok(x.pieces.every(p=>p.label&&p.w>=44&&p.h>=48));assert.ok((await page.locator("#"+pre+"-status").textContent()).includes("平行四辺形"));}}
   assert.ok(await page.locator('[data-shape-scroll="'+pre+'-board"]').isVisible());
   }

   // Capture the actual learning section, not a fabricated mockup. These are
   // review evidence; the image contents still need human visual approval.
   const file=s.id+"-"+width+".png",image=await target.screenshot({path:join(out,file),animations:"disabled"});assert.ok(image.length>1000);
   const bounds=await target.boundingBox();rows.push({scene:s.id,viewportWidth:width,file,bytes:image.length,sha256:createHash("sha256").update(image).digest("hex"),width:image.readUInt32BE(16),height:image.readUInt32BE(20),sectionWidth:Math.round(bounds.width),controlLayout,horizontalOverflow:false,humanVisualReview:"pending"});
  }
 }
 assert.equal(await page.evaluate(()=>JSON.stringify({...localStorage})),initial);assert.deepEqual(errors,[]);assert.equal(rows.length,18);
 await writeFile(join(out,"manifest.json"),JSON.stringify({version:"GV2.2",sourceHead:process.env.GEOMETRY_VISUAL_HEAD||null,sourceCommit:process.env.GITHUB_SHA||null,runId:process.env.GITHUB_RUN_ID||null,checks:"passed",screenshots:rows,keyboard:"native buttons: select, rotate, undo",layout:"numbered pieces, compact directional pad, tablet layout, scroll mode and nearby history controls",recording:"none",humanVisualReview:"pending"},null,2)+"\n");
 console.log("GV2: 18 real browser captures, keyboard links and controls, numbered pieces, two-row directions, responsive arrangement and record isolation passed.");
 await ctx.close();
}finally{await browser?.close();await new Promise(ok=>server.close(ok))}
