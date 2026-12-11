import {createServer} from "node:http";
import {readFile,stat,mkdir,writeFile,rm} from "node:fs/promises";
import {resolve,join,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {chromium} from "playwright";
import Foundation from "../foundation/model.js";
const root=resolve(fileURLToPath(new URL("../",import.meta.url))),out=resolve(process.env.TUTORIAL_OUTPUT||join(root,".tutorial-output")),overlay=join(out,"site-overlay"),media=join(overlay,"guide","media"),work=join(out,".capture");
await mkdir(media,{recursive:true});await mkdir(work,{recursive:true});
const spec=JSON.parse(await readFile(join(root,"guide/tutorials.json"),"utf8")),template=await readFile(join(root,"guide/tutorials.html"),"utf8"),results=[];
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".mp4":"video/mp4",".jpg":"image/jpeg"};
async function fileAt(dir,path){let p=resolve(dir,"."+path);if(p!==dir&&!p.startsWith(dir+sep))throw Error("scope");if((await stat(p)).isDirectory())p=join(p,"index.html");return p}
const server=createServer(async(req,res)=>{try{const p=decodeURIComponent(new URL(req.url,"http://localhost").pathname);let file;try{file=await fileAt(overlay,p);await stat(file)}catch{file=await fileAt(root,p)}const data=await readFile(file),type=types[extname(file)]||"application/octet-stream";const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||"");if(range&&extname(file)===".mp4"){const a=Number(range[1]),b=range[2]?Math.min(Number(range[2]),data.length-1):data.length-1;if(a>b){res.writeHead(416);res.end();return}res.writeHead(206,{"Content-Type":type,"Content-Range":"bytes "+a+"-"+b+"/"+data.length,"Accept-Ranges":"bytes","Content-Length":b-a+1});res.end(data.subarray(a,b+1))}else{res.writeHead(200,{"Content-Type":type,"Content-Length":data.length,"Accept-Ranges":"bytes"});res.end(data)}}catch{res.writeHead(404);res.end("not found")}});
await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok)});const base="http://127.0.0.1:"+server.address().port;let browser;
try{
 browser=await chromium.launch({headless:true});
 for(const chapter of spec.chapters){
  const ctx=await browser.newContext({viewport:{width:1280,height:720},deviceScaleFactor:1,locale:"ja-JP",recordVideo:{dir:work,size:{width:1280,height:720}}});
  const page=await ctx.newPage(),video=page.video(),errors=[];page.on("pageerror",e=>errors.push(e.message));page.setDefaultTimeout(10000);
  const visible=async s=>{const x=page.locator(s).first();await x.waitFor({state:"visible"});return x};
  async function focus(s){const x=await visible(s);await x.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));return x}
  async function subtitle(text,s){
   if(s)await focus(s);await page.evaluate(async({text,title})=>{await document.fonts.ready;let box=document.getElementById("tutorial-caption");if(!box){box=document.createElement("div");box.id="tutorial-caption";box.setAttribute("aria-hidden","true");box.style.cssText="position:fixed;left:24px;right:24px;bottom:16px;z-index:2147483647;background:rgba(20,43,70,.96);color:white;border:2px solid #b5d7f5;border-radius:12px;padding:10px 18px;pointer-events:none;text-align:center;font-family:'Noto Sans CJK JP',sans-serif;line-height:1.4";document.body.append(box);document.body.style.paddingBottom="110px"}box.replaceChildren();const tag=document.createElement("div");tag.textContent="算数アタック！ / "+title;tag.style.cssText="font-size:17px;color:#d7e9fb";const line=document.createElement("div");line.textContent=text;line.style.cssText="font-size:30px;font-weight:700";box.append(tag,line)}, {text,title:chapter.title});await page.waitForTimeout(2600)
  }
  async function goto(path,s){await page.goto(base+path,{waitUntil:"domcontentloaded"});await visible(s);await page.evaluate(()=>document.fonts.ready)}
  async function click(x){if(typeof x==="string")x=page.locator(x).first();await x.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));const b=await x.boundingBox();if(b)await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:8});await page.waitForTimeout(250);await x.click();await page.waitForTimeout(200)}
  try{
   switch(chapter.id){
   case "grade":
    await goto("/","#grades-heading");await subtitle("まず、学びたい学年を選びます。","#grades-heading");await click('.grade-choice[href="#grade-2"]');await visible('[data-grade-guide="2"]');await subtitle("おすすめ教材を確認します。",'[data-grade-guide="2"] h3');await subtitle("授業の復習や、前の学年の学び直しに。","#results-heading");break;
   case "foundation":{
    await goto("/foundation/#make-ten","#learn-view");await subtitle("10のまとまりを図と数で考えます。","#learn-view");await click("#show-example");await visible("#feedback");await subtitle("例題で考え方を確かめます。","#feedback");await click("#practice-mode");await visible("#answer-options button");const q=Foundation.makeQuestion("make-ten",0);await click(page.locator("#answer-options button").nth(q.choices.indexOf(q.answer)));await subtitle("練習で自分の考え方を確かめましょう。","#next-question");break}
   case "geometry":{
    await goto("/admissions/geometry-builder.html?topic=l-three&range=large&support=independent&n=4","#geometry-start");await subtitle("図形思考ラボで補助線の問題を選びます。","#geometry-start");await click("#geometry-start");await visible("#geometry-board svg");const q=await page.evaluate(()=>MathGeometryBuilder.make("l-three","large",4));await subtitle("点を2つ選ぶと補助線を1本引けます。","#geometry-board");for(const [i,edge] of q.required.entries()){const [a,b]=edge.split("-");await click('#geometry-points [data-point="'+a+'"]');await click('#geometry-points [data-point="'+b+'"]');await subtitle(i===0?"1本目の補助線が引けました。":"2本の補助線で図形を分けて考えます。","#geometry-board")}assert.equal(await page.locator("[data-drawn-line]").count(),2);break}
   case "reasoning":{
    await goto("/admissions/reasoning.html?mode=review&reviewForm=A&reviewKind=ratio&reviewStage=base","#nrx-review-check");await subtitle("基礎・類題・別の場面からステップを選びます。",".nrx-review-steps");await click(page.getByRole("button",{name:"ヒント1を見る",exact:true}));await subtitle("迷ったらヒントを1つずつ使います。",".nrx-hints");const a=await page.evaluate(()=>MathReasoning.reviewPlan("A","ratio")[0].question.answer);await page.locator(".nrx-input input").fill(String(a));await click("#nrx-review-check");await subtitle("答えを確かめ、考え方を説明します。",".nrx-review-result");await click(page.getByRole("button",{name:"次のステップへ",exact:true}));assert.equal(await page.locator("[data-review-stage=variant]").getAttribute("aria-pressed"),"true");await subtitle("類題や別の場面でも試せます。",".nrx-review-steps");break}
   case "admissions":
    await goto("/admissions/reasoning.html?mode=science&case=water","#nrx-science-check");await subtitle("資料の表と問題の条件を読み取ります。",".nrx-table");await page.locator(".nrx-input input").first().fill("50");await page.locator("textarea").fill("10L使うと、40Lと60Lで100Lになります。");await subtitle("数値と理由の記述を分けて入力します。","textarea");await click("#nrx-science-check");await visible(".nrx-rubric");await subtitle("記述の自己確認は数値の点数とは別です。",".nrx-rubric");break;
   case "paper":{
    await goto("/admissions/reasoning.html?mode=print&pack=review&paperForm=A&paperKind=ratio","#nrx-book");await subtitle("セット・分野を選び問題冊子を表示。","#nrx-book [data-paper-question]");const ids=await page.locator("[data-paper-question]").evaluateAll(n=>n.map(e=>e.dataset.paperQuestion));await click(page.getByRole("button",{name:"別冊ヒント",exact:true}));await subtitle("ヒントは問題と別の冊子に。","#nrx-book .nrx-hint");await click(page.getByRole("button",{name:"別冊解答",exact:true}));assert.deepEqual(await page.locator("[data-paper-question]").evaluateAll(n=>n.map(e=>e.dataset.paperQuestion)),ids);await subtitle("同じ問題IDで解説を確認できます。","#nrx-book .nrx-explain");await click(page.getByRole("button",{name:"問題冊子",exact:true}));await subtitle("必要な冊子を選んで印刷。余白はプレビューで確認。",".nrx-controls");break}
   default:throw Error("unknown tutorial")
   }
   assert.deepEqual(errors,[]);await page.screenshot({path:join(media,chapter.id+".jpg"),type:"jpeg",quality:85});
  }finally{await ctx.close()}
  const input=await video.path(),file=join(media,chapter.id+".mp4");
  execFileSync("ffmpeg",["-hide_banner","-loglevel","error","-y","-i",input,"-vf","fps=24,scale=1280:720,format=yuv420p","-an","-c:v","libx264","-preset","fast","-crf","22","-movflags","+faststart",file],{stdio:"inherit",timeout:90000});
  const probe=JSON.parse(execFileSync("ffprobe",["-v","error","-show_streams","-show_format","-of","json",file],{encoding:"utf8"})),v=probe.streams.find(s=>s.codec_type==="video"),seconds=Number(probe.format.duration);assert.equal(v.codec_name,"h264");assert.equal(v.width,1280);assert.equal(v.height,720);assert.ok(seconds>=7&&seconds<=90,chapter.id+" duration "+seconds);assert.equal(probe.streams.filter(s=>s.codec_type==="audio").length,0);
  execFileSync("ffmpeg",["-v","error","-i",file,"-f","null","-"],{stdio:"inherit",timeout:90000});
  results.push({...chapter,file:"guide/media/"+chapter.id+".mp4",poster:"guide/media/"+chapter.id+".jpg",seconds:Math.round(seconds*10)/10,bytes:(await stat(file)).size,width:1280,height:720,captions:"burned-in Japanese",audio:"none"});console.log("Tutorial "+chapter.id+" "+seconds.toFixed(1)+"s verified");
 }
 let generated=template;for(const v of results){const start="<!-- MEDIA:"+v.id+" -->",end="<!-- END:"+v.id+" -->",i=generated.indexOf(start),j=generated.indexOf(end,i);assert.ok(i>=0&&j>i);generated=generated.slice(0,i)+start+'<video controls playsinline preload="none" poster="./media/'+v.id+'.jpg" aria-label="'+v.title+'の操作動画"><source src="./media/'+v.id+'.mp4" type="video/mp4">動画を再生できない場合は下の手順を読んでください。</video><p class="tv-media-note">約'+Math.round(v.seconds)+'秒・日本語テロップ・音声なし</p>'+generated.slice(j)}
 await writeFile(join(overlay,"guide","tutorials.html"),generated);
 await writeFile(join(out,"manifest.json"),JSON.stringify({version:spec.version,sourceCommit:process.env.GITHUB_SHA||"local",videos:results,review:"technical-validation-only",publication:"not-approved"},null,2)+"\n");
 await writeFile(join(out,"README.txt"),"開発確認用。site-overlay/guide/ に6本のMP4・画像・動画ページ差替え版があります。元のアプリに重ねて確認する素材です。公開済みではありません。");
 const ctx=await browser.newContext(),page=await ctx.newPage();await page.goto(base+"/guide/tutorials.html");assert.equal(await page.locator("video").count(),6);for(const v of results){const player=page.locator('#tutorial-'+v.id+' video');await player.evaluate(el=>new Promise((ok,fail)=>{el.addEventListener("loadedmetadata",ok,{once:true});el.addEventListener("error",()=>fail(Error("video load failed")),{once:true});el.load();setTimeout(()=>fail(Error("video load timeout")),10000)}));assert.ok(await player.evaluate(el=>el.duration>7&&el.videoWidth===1280&&el.videoHeight===720));}await ctx.close();console.log("All six actual-screen MP4 videos passed full decode and player metadata checks.");
}finally{await browser?.close();await new Promise(ok=>server.close(ok));await rm(work,{recursive:true,force:true})}
