import test from "node:test";
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile,stat} from "node:fs/promises";
import {resolve,join,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "playwright";
import Lab from "../lab/model.js";
import Foundation from "../foundation/model.js";
const root=resolve(fileURLToPath(new URL("../",import.meta.url)));
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8"};
const server=createServer(async(req,res)=>{try{
 const u=new URL(req.url,"http://localhost"),p=resolve(root,"."+decodeURIComponent(u.pathname));if(p!==root&&!p.startsWith(root+sep)){res.writeHead(403);res.end();return}
 const info=await stat(p);const file=info.isDirectory()?join(p,"index.html"):p;
 const data=await readFile(file);res.writeHead(200,{"Content-Type":types[extname(file)]||"application/octet-stream"});res.end(data);
 }catch{res.writeHead(404);res.end("Not found")}});
async function visible(page,selector){await page.locator(selector).first().waitFor({state:"visible",timeout:5000})}
async function noOverflow(page,label){const d=await page.evaluate(()=>({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(d.scroll<=d.w+2,label+" overflow: "+JSON.stringify(d))}
test("browser journeys: grade navigation, saved state, all lab quizzes, print output and responsive widths", {timeout:540000},async()=>{
 await new Promise((resolve,reject)=>{server.once("error",reject);server.listen(0,"127.0.0.1",resolve)});
 const base="http://127.0.0.1:"+server.address().port;let browser;
 try{
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({viewport:{width:1024,height:768}}),page=await context.newPage();
  page.setDefaultTimeout(5000);
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto(base+"/");await visible(page,".grade-choice");
  await page.locator('.grade-choice[href="#grade-2"]').click();await visible(page,'[data-grade-guide="2"]');
  assert.equal(await page.locator('[data-grade-guide="2"] [data-guide-primary]').getAttribute("data-open-lesson"),"g2-053keta");
  assert.equal(await page.locator('[data-foundation-start="2"]').getAttribute("href"),"./foundation/#capacity");
  const keys=await page.evaluate(()=>JSON.parse(localStorage.getItem("math-portal:v1:selected-grade")));
  assert.deepEqual(keys,{schemaVersion:1,grade:2});
  await page.goto(base+"/#path-numbers");await visible(page,'[data-path-panel="numbers"]');
  await page.locator('[data-path-panel="numbers"] input[data-review-id="g2-053keta"]').check();
  await page.goto(base+"/#grade-2");await visible(page,'[data-grade-guide="2"]');
  assert.equal(await page.locator('[data-grade-guide="2"] [data-guide-primary]').getAttribute("data-open-lesson"),"g2-02tasizan");
  await page.goto(base+"/#home");await visible(page,"#saved-grade-link");
  await page.locator("#forget-grade").click();
  assert.equal(await page.evaluate(()=>localStorage.getItem("math-portal:v1:selected-grade")),null);
  assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem("math-portal:v1:review-marks")).ids.includes("g2-053keta")));
  await page.goto(base+"/#path-fractions");await visible(page,'[data-path-panel="fractions"]');
  assert.equal(await page.locator('[data-path-panel="fractions"] .path-lab-link').getAttribute("href"),"./lab/#fractions");
  await page.goto(base+"/#home");await page.locator("#search-input").fill("分数");await page.locator("#search-form button").click();await visible(page,"#results-heading");
  assert.ok((await page.locator("[data-lesson-id]:visible").count())>0);assert.ok((await page.locator("[data-lesson-id]:visible").count())<85);
  for(const width of [320,375,390,768,1024,1440]){
   await page.setViewportSize({width,height:800});await page.goto(base+"/");await visible(page,".grade-choice");await noOverflow(page,"home "+width);
   const rect=await page.locator(".grade-choice").first().boundingBox();assert.ok(rect.width>=48&&rect.height>=48);
   await page.goto(base+"/#grade-3");await visible(page,'[data-grade-guide="3"]');await noOverflow(page,"grade "+width);
   await page.goto(base+"/lab/#volume");await visible(page,'[data-panel="volume"]');await noOverflow(page,"volume "+width);
   await page.goto(base+"/print/?grade=3");await visible(page,"#print-topics button");await noOverflow(page,"print "+width);
  }
  await page.setViewportSize({width:1024,height:768});
  for(const topic of ["fractions","clock","area","place","angle","ratio","column","numberline","volume","net","relation","graphs"]){
   await page.goto(base+"/lab/#"+topic);await page.reload();await visible(page,'[data-panel="'+topic+'"]');
   const panel=page.locator('[data-panel="'+topic+'"]');await page.locator("#quiz-mode").click();await visible(page,'[data-question="'+topic+'"]');
   for(let i=0;i<10;i++){
    if(topic==="fractions"){const q=Lab.fractionQuestions[i];await panel.locator('[data-compare="'+Lab.fractionCompare(q.a,q.b)+'"]').click()}
    else if(topic==="net"){assert.equal(await panel.locator('#net-board [aria-pressed="true"]').count(),6);await panel.locator('[data-net-answer="'+Lab.netQuestions[i].valid+'"]').click()}
    else if(topic==="clock"){let t=Lab.clockQuestions[i];for(const step of [60,5,1])while(t>=step){await panel.locator('[data-clock="'+step+'"]').click();t-=step}await panel.locator("#check-clock").click()}
    else{
     let answer;
     if(topic==="area")answer=Lab.area(...Lab.areaQuestions[i]);
     if(topic==="place")answer=Lab.placeQuestions[i];
     if(topic==="angle")answer=Lab.angleQuestions[i];
     if(topic==="ratio")answer=Lab.ratioQuestions[i][1];
     if(topic==="column")answer=Lab.columnMath(...Lab.columnQuestions[i]).result;
     if(topic==="numberline")answer=Lab.lineInfo(...Lab.lineQuestions[i]).decimal;
     if(topic==="volume")answer=Lab.volumeInfo(...Lab.volumeQuestions[i]).total;
     if(topic==="relation")answer=Lab.functionValue(...Lab.relationQuestions[i]);
     if(topic==="graphs")answer=Lab.graphAnswer(Lab.graphQuestions[i]);
     assert.notEqual(answer,undefined);
     const field=panel.locator("#"+topic+"-answer");
     if(i===0&&topic==="area"){await field.fill("0");await panel.locator("#area-answer-form button").click();await visible(page,"#quiz-feedback");assert.ok((await page.locator("#feedback-text").textContent()).includes("もう一度"))}
     await field.fill(String(answer));await panel.locator("#"+topic+"-answer-form button").click();
    }
    await visible(page,"#next-question");assert.ok((await page.locator("#feedback-text").textContent()).includes("正解"));await page.locator("#next-question").click();
   }
   await visible(page,"#quiz-result");assert.ok((await page.locator("#result-score").textContent()).includes(topic==="area"?"9 / 10":"10 / 10"),topic);
   await page.locator("#result-explore").click();await visible(page,'[data-panel="'+topic+'"]');
   console.log("10 questions completed:",topic);
  }
  await page.goto(base+"/lab/#net");await page.reload();await visible(page,'[data-panel="net"]');
  assert.equal(await page.locator("[data-net-preset]").count(),11);
  await page.locator('[data-net-preset="10"]').click();await page.locator('[data-fold="1"]').click();assert.ok((await page.locator("#net-fold-output").textContent()).includes("25%"));
  await page.locator("#net-clear").click();assert.ok((await page.locator("#net-count").textContent()).includes("0 / 6"));
  await page.locator("#presentation-toggle").click();assert.equal(await page.locator("#presentation-toggle").getAttribute("aria-pressed"),"true");await page.locator("#presentation-toggle").click();
  await page.goto(base+"/lab/#relation");await visible(page,'[data-panel="relation"]');await page.locator('[data-relation-kind="inverse"]').click();assert.ok((await page.locator("#relation-equation").textContent()).includes("÷"));
  await page.goto(base+"/lab/#graphs");await visible(page,'[data-panel="graphs"]');await page.locator('[data-graph-kind="line"]').click();assert.equal(await page.locator("#graphs-svg polyline").count(),1);
  await page.goto(base+"/#home");await page.locator("#search-input").fill("そろばん");await page.locator("#search-form button").click();await visible(page,'[data-supplement-result="abacus"]');assert.equal(await page.locator("#empty").isVisible(),false);
  await page.goto(base+"/#topic-measure");await visible(page,'[data-supplement-result="mass"]');
  await page.goto(base+"/#grade-1");await visible(page,'[data-supplement="count"]');assert.equal(await page.locator('[data-grade-guide="1"] [data-supplement]').count(),6);
  await page.goto(base+"/#grade-3");await visible(page,'[data-supplement="mass"]');assert.equal(await page.locator('[data-grade-guide="3"] [data-supplement]').count(),9);
  for(const grade of [2,4,5,6]){await page.goto(base+"/#grade-"+grade);await visible(page,'[data-grade-guide="'+grade+'"] [data-supplement]');assert.equal(await page.locator('[data-grade-guide="'+grade+'"] [data-supplement]').count(),3)}
  await page.goto(base+"/#topic-area");await visible(page,'[data-supplement-result="circle-area"]');
  await page.goto(base+"/progress/?grade=1");await visible(page,"#enable-recording");await page.locator("#enable-recording").click();assert.ok((await page.locator("#storage-status").textContent()).includes("有効"));
  for(const unit of Foundation.units){
   await page.goto(base+"/foundation/#"+unit.id);await page.reload();await visible(page,"#learn-view");await page.locator("#show-example").click();await visible(page,"#feedback");await page.locator("#practice-mode").click();
   for(let i=0;i<10;i++){const q=Foundation.makeQuestion(unit.id,i);const choices=page.locator("#answer-options button");assert.equal(await choices.count(),3);if(i===0&&unit.id==="count"){await choices.nth(q.choices.findIndex(a=>a!==q.answer)).click();assert.ok((await page.locator("#feedback").textContent()).includes("もう一度"))}await choices.nth(q.choices.indexOf(q.answer)).click();await visible(page,"#next-question");await page.locator("#next-question").click()}
   await visible(page,"#foundation-result");assert.ok((await page.locator("#score").textContent()).includes(unit.id==="count"?"9 / 10":"10 / 10"));if(unit.id==="count"){await page.locator("#save-result").click();assert.ok((await page.locator("#record-message").textContent()).includes("記録しました"));await visible(page,"#review-summary");assert.equal(await page.locator(".review-item").count(),1);await page.locator("#retry-missed").click();const q=Foundation.makeQuestion("count",0);assert.ok((await page.locator("#question-counter").textContent()).includes("1 / 1"));await page.locator("#answer-options button").nth(q.choices.indexOf(q.answer)).click();await page.locator("#next-question").click();await visible(page,"#foundation-result");assert.ok((await page.locator("#score").textContent()).includes("1 / 1"));assert.equal(await page.locator("#review-summary").isVisible(),false);await page.locator("#save-result").click();assert.ok((await page.locator("#record-message").textContent()).includes("記録しました"))}
   console.log("10 foundation questions completed:",unit.id);
  }
  await page.goto(base+"/progress/?grade=1");await visible(page,'[data-progress-unit="count"]');assert.ok((await page.locator('[data-progress-unit="count"]').textContent()).includes("取り組んだ"));assert.ok((await page.locator("#progress-next").textContent()).includes("なんばんめ"));await page.locator("#disable-recording").click();assert.ok((await page.locator("#progress-count").textContent()).includes("0 / 6"));await page.locator("#enable-recording").click();assert.ok((await page.locator("#progress-count").textContent()).includes("1 / 6"));page.once("dialog",d=>d.accept());await page.locator("#clear-progress").click();assert.ok((await page.locator("#progress-count").textContent()).includes("0 / 6"));assert.ok(await page.evaluate(()=>JSON.parse(localStorage.getItem("math-portal:v1:review-marks")).ids.includes("g2-053keta")));
  for(const width of [320,390,768,1440]){await page.setViewportSize({width,height:800});await page.goto(base+"/foundation/#abacus");await page.reload();await visible(page,"#diagram");await noOverflow(page,"foundation "+width)}
  await page.setViewportSize({width:1024,height:768});
  for(const g of [1,2,3,4,5,6]){
   await page.goto(base+"/review/?grade="+g);await visible(page,"#start");assert.equal(await page.locator(".review-topic").count(),4);assert.equal(await page.locator('[data-review-grade="'+g+'"]').getAttribute("aria-pressed"),"true");
   if(g===1)await page.locator('[data-level="intro"]').click();else if(g===6){await page.locator('[data-level="challenge"]').click();await page.locator('[data-count="20"]').click()}
   await page.locator("#start").click();await visible(page,"#quiz");if(g===1)assert.equal(await page.locator("#hint-box").isVisible(),true);
   const total=g===6?20:10;
   for(let i=0;i<total;i++){const opts=page.locator("#options button");assert.equal(await opts.count(),3);let done=false;for(let j=0;j<3;j++){await opts.nth(j).click();if(await page.locator("#next").isVisible()){done=true;break}}assert.ok(done);await page.locator("#next").click()}
   await visible(page,"#result");assert.equal(await page.locator("#topic-report .report-card").count(),4);
   if(g===1&&await page.locator("#retry-missed").isVisible()){await page.locator("#retry-missed").click();await visible(page,"#quiz");assert.ok((await page.locator("#quiz-mode").textContent()).includes("まちがい直し"))}
  }
  await page.goto(base+"/review/?grade=1&topic=missing10");await visible(page,"#start");assert.equal(await page.locator('[data-topic-id="missing10"]').getAttribute("aria-pressed"),"true");await page.locator('[data-level="intro"]').click();assert.equal(await page.locator('[data-count="20"]').isDisabled(),true);for(let i=0;i<5;i++){await page.locator("#all-topics").click();assert.equal(await page.locator("#all-topics").getAttribute("aria-pressed"),"true");assert.equal(await page.locator('[data-count="20"]').isDisabled(),false);await page.locator('[data-topic-id="missing10"]').click();assert.equal(await page.locator('[data-count="20"]').isDisabled(),true)}await page.locator("#start").click();for(let i=0;i<10;i++){assert.ok((await page.locator("#quiz-heading").textContent()).includes("まとまり"));const opts=page.locator("#options button");for(let j=0;j<3;j++){await opts.nth(j).click();if(await page.locator("#next").isVisible())break}await page.locator("#next").click()}await visible(page,"#result");assert.equal(await page.locator("#topic-report .report-card").count(),1);for(const g of [1,2,3,4,5,6]){await page.goto(base+"/story/?grade="+g);await visible(page,"#start");assert.equal(await page.locator(".story-topic").count(),3);if(g===6)await page.locator('[data-level="challenge"]').click();await page.locator("#start").click();for(let i=0;i<6;i++){for(let stage=0;stage<2;stage++){const choices=page.locator("#options button");assert.equal(await choices.count(),3);for(let j=0;j<3;j++){await choices.nth(j).click();if(await page.locator("#next").isVisible())break}await page.locator("#next").click()}}await visible(page,"#result");assert.ok((await page.locator("#score").textContent()).includes("/ 6問"));console.log("Story practice completed: grade",g)}
  await page.goto(base+"/print/?grade=6&topic=inverse");await visible(page,"#print-topics button");assert.equal(await page.locator('[data-print-topic="inverse"]').getAttribute("aria-pressed"),"true");assert.equal(await page.locator("#practice-topic").getAttribute("href"),"../review/?grade=6&topic=inverse");
  await page.goto(base+"/print/?grade=6");await visible(page,"#print-topics button");
  assert.equal(await page.locator('#print-grades [aria-pressed="true"]').textContent(),"6年生");
  assert.equal(await page.locator("#print-topics button").count(),4);
  await page.locator('[data-count="20"]').click();await page.locator("#generate").click();await visible(page,"#worksheet-preview");
  assert.equal(await page.locator(".worksheet-page").count(),4);
  const prompts=await page.locator(".worksheet-page:not(.answer-page) .question-prompt").allTextContents();assert.equal(prompts.length,20);assert.equal(new Set(prompts).size,20);
  const answerPages=await page.locator(".answer-page .question-prompt").allTextContents();assert.deepEqual(answerPages,prompts);
  const seed=await page.locator("#worksheet-seed").inputValue();
  await page.locator(".print-settings details summary").click();await page.locator("#restore").click();await visible(page,"#worksheet-preview");
  assert.equal(await page.locator("#worksheet-seed").inputValue(),seed);assert.deepEqual(await page.locator(".worksheet-page:not(.answer-page) .question-prompt").allTextContents(),prompts);
  const pdfPageCount=bytes=>(Buffer.from(bytes).toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length;
  const pdf=await page.pdf({preferCSSPageSize:true,printBackground:false});assert.equal(pdfPageCount(pdf),4,"A4 problem and solution pages");
  await page.locator("#include-answers").uncheck();assert.equal(await page.locator(".answer-page:visible").count(),0);const noAnswers=await page.pdf({preferCSSPageSize:true});assert.equal(pdfPageCount(noAnswers),2,"A4 problems only");
  // Thinking lab: actually draw two bars, annotate them, solve and inspect science rubric.
  await page.goto(base+"/admissions/#technique");await visible(page,"#math-start");await page.locator("#math-start").click();await visible(page,"#drawing");assert.equal(await page.locator("#math-answer").isVisible(),false);await page.locator("#draw-check").click();assert.ok((await page.locator("#draw-feedback").textContent()).includes("両方")||(await page.locator("#draw-feedback").textContent()).includes("まず"));for(const [row,n] of [["a",6],["b",4]])for(let i=0;i<n;i++)await page.locator('[data-row="'+row+'"][data-delta="1"]').click();await page.locator('[data-mark="total"]').click();await page.locator('[data-mark="difference"]').click();await page.locator("#draw-check").click();await visible(page,"#math-answer");assert.ok((await page.locator("#draw-preview").getAttribute("aria-label")).includes("A 6目盛り、B 4目盛り"));await page.locator("#answer-input").fill("15");await page.locator("#answer-form button").click();await visible(page,"#math-solution");
  await page.goto(base+"/admissions/#science");await visible(page,'[data-science-id="lever"]');await page.locator('[data-science-id="lever"]').click();for(const answer of ["480","5"]){await page.locator("#science-answer").fill(answer);await page.locator("#science-form button").click();await page.locator("#science-next").click()}await visible(page,"#science-written");await page.locator("#written").fill("距離を半分にする。40g・12cmと80g・6cmは積480。");await page.locator("#show-rubric").click();await visible(page,"#rubric-panel");for(const el of await page.locator("[data-rubric]").all())await el.check();await page.locator("#science-next").click();await visible(page,"#science-result");assert.ok((await page.locator("#science-score").textContent()).includes("3 / 3観点"));
  await page.goto(base+"/admissions/#exam");await visible(page,'[data-math-topic="crane"]');await page.locator('[data-math-topic="crane"]').click();await page.locator("#math-start").click();await page.locator("#answer-input").fill("3");await page.locator("#answer-form button").click();await visible(page,"#math-solution");assert.ok((await page.locator("#solution-steps").textContent()).includes("全部つる"));await page.setViewportSize({width:320,height:720});await noOverflow(page,"admissions exam 320");await page.setViewportSize({width:1024,height:768});
  // Build each of the three new mathematical representations from zero.
  for(const [id,fields,answer] of [["crane",{base:2,extra:2,wide:3},"3"],["travel",{speedA:60,speedB:40,meeting:5},"5"],["cases",{a:2,b:3,c:2},"12"]]){await page.goto(base+"/admissions/#technique");await page.reload();await visible(page,'[data-math-topic="'+id+'"]');await page.locator('[data-math-topic="'+id+'"]').click();await page.locator("#math-start").click();await visible(page,"#technique-tool");assert.equal(await page.locator("#math-answer").isVisible(),false);for(const [key,value] of Object.entries(fields)){await page.locator('[data-tool-field="'+key+'"]').fill(String(value));await page.locator('[data-tool-field="'+key+'"]').press("Tab")}await page.locator("#tool-check").click();await visible(page,"#math-answer");await page.locator("#answer-input").fill(answer);await page.locator("#answer-form button").click();await visible(page,"#math-solution");await page.setViewportSize({width:320,height:740});await noOverflow(page,"technique "+id+" 320");await page.setViewportSize({width:1024,height:768});console.log("Constructed technique:",id)}
  await page.goto(base+"/admissions/#science");await page.reload();await page.locator('[data-science-id="sediment"]').click();await visible(page,"#science-chart-wrap");assert.equal(await page.locator("#science-chart rect").count(),9);for(const answer of ["65","85"]){await page.locator("#science-answer").fill(answer);await page.locator("#science-form button").click();await page.locator("#science-next").click()}await visible(page,"#science-written");await page.locator("#written").fill("砂25%、泥80%。この条件では泥の方が割合が高い。");await page.locator("#show-rubric").click();await visible(page,"#rubric-panel");await page.locator("#science-next").click();await visible(page,"#science-result");console.log("Science chart and written review completed.");
  // Answers must be reachable even if the learner cannot finish the drawing.
  await page.goto(base+"/admissions/#technique");await page.reload();await page.locator("#math-start").click();await page.locator("#draw-example").click();await visible(page,"#math-solution");assert.ok((await page.locator("#solution-answer").textContent()).includes("15"));await visible(page,"#solution-details svg");await page.locator("#retry-same").click();assert.equal(await page.locator("#math-answer").isVisible(),false);
  await page.goto(base+"/admissions/#exam");await page.reload();await page.locator('[data-math-topic="similarity"]').click();await page.locator("#math-start").click();await visible(page,"#problem-figure svg");await page.locator("#answer-input").fill("4");await page.locator("#answer-form button").click();await visible(page,"#solution-answer");assert.ok((await page.locator("#solution-details").textContent()).includes("別解・別の考え方"));await visible(page,"#solution-details svg");
  await page.goto(base+"/admissions/answers.html?topic=auxiliary&level=advanced");await visible(page,".book-item");assert.equal(await page.locator(".book-item").count(),10);assert.equal(await page.locator(".book-solution .solution-answer").count(),10);await page.emulateMedia({media:"print"});await page.evaluate(()=>document.body.classList.add("questions-only"));assert.equal(await page.locator(".book-solution:visible").count(),0);assert.equal(await page.locator(".write-space:visible").count(),10);await page.evaluate(()=>document.body.classList.remove("questions-only"));await page.emulateMedia({media:"screen"});
  await page.goto(base+"/admissions/answers.html?mode=science&case=sediment");await visible(page,".book-item");assert.equal(await page.locator(".book-item").count(),3);assert.ok((await page.locator("#book-items").textContent()).includes("砂25%"));assert.ok((await page.locator("#book-items").textContent()).includes("許容解"));
  await page.goto(base+"/admissions/#science");await page.reload();await page.locator('[data-science-id="lever"]').click();for(let i=0;i<2;i++){await page.locator("#science-reveal").click();await page.locator("#science-next").click()}await page.locator("#read-sample").click();await visible(page,"#written-accept");assert.equal(await page.locator("#rubric input:disabled").count(),3);await page.locator("#science-next").click();await visible(page,"#science-result");assert.ok((await page.locator("#science-score").textContent()).includes("自己採点なし"));console.log("Answer access, geometry solution, printable books and written example verified.");
  await page.goto(base+"/admissions/challenge.html");await visible(page,"#challenge-start");await page.locator('[data-mode="compound"]').click();await page.locator("#challenge-start").click();await visible(page,"#challenge-work");assert.equal(await page.locator("#challenge-number-grid button").count(),6);
  await page.locator("#challenge-answer").fill("99999999");await page.locator("#challenge-flag").check();await page.locator("#challenge-hint").click();await visible(page,"#challenge-hint-text");await page.locator("#challenge-next").click();await page.locator("#challenge-prev").click();assert.equal(await page.locator("#challenge-answer").inputValue(),"99999999");assert.equal(await page.locator("#challenge-flag").isChecked(),true);assert.equal(await page.locator("#challenge-result").isVisible(),false);
  page.once("dialog",d=>d.accept());await page.locator("#challenge-finish").click();await visible(page,"#challenge-result");assert.equal(await page.locator("#challenge-reports .book-item").count(),6);assert.equal(await page.locator("#challenge-reports .solution-answer").count(),6);assert.ok((await page.locator("#challenge-summary").textContent()).includes("未回答 5問"));await page.locator("#challenge-retry").click();await visible(page,"#challenge-work");assert.equal(await page.locator("#challenge-answer").inputValue(),"");await noOverflow(page,"compound challenge");console.log("Blind compound challenge, flag, review and all answers verified.");
  await page.goto(base+"/admissions/#science");await page.reload();await page.locator('[data-science-id="solar-plan"]').click();await visible(page,"#science-extra-materials table");assert.equal(await page.locator("#science-work table").count(),2);assert.ok((await page.locator("#science-material-title").textContent()).includes("資料A"));for(const answer of ["620","180","220"]){await page.locator("#science-answer").fill(answer);await page.locator("#science-form button").click();await page.locator("#science-next").click()}await page.locator("#written").fill("照明1時間、送風機3時間減らす。40+180=220Wh減り、400Whで使える。");await page.locator("#show-rubric").click();await visible(page,"#written-reason");await page.locator("#science-next").click();await visible(page,"#science-result");assert.ok((await page.locator("#science-score").textContent()).includes("3 / 3問"));
  await page.goto(base+"/admissions/answers.html?mode=science&case=water-filter");await visible(page,"#book-material table");assert.equal(await page.locator("#book-material table").count(),2);assert.equal(await page.locator(".book-item").count(),4);assert.ok((await page.locator("#book-items").textContent()).includes("0.8×10"));console.log("Two-source science and full answer book verified.");
  await page.goto(base+"/admissions/#technique");await page.reload();await page.locator('[data-math-topic="venn"]').click();await page.locator("#math-start").click();await visible(page,"#technique-tool");await page.locator("#tool-check").click();assert.equal(await page.locator("#math-answer").isVisible(),false);
  for(const [id,n] of Object.entries({onlyA:5,both:2,onlyB:3,neither:2})){const input=page.locator('[data-tool-field="'+id+'"]');await input.fill(String(n));await input.press("Tab")}await page.locator("#tool-check").click();await visible(page,"#math-answer");await page.locator("#answer-input").fill("10");await page.locator("#answer-form button").click();await visible(page,"#math-solution");await visible(page,"#solution-details svg");await page.setViewportSize({width:320,height:740});await noOverflow(page,"Venn drawing 320");await page.setViewportSize({width:1024,height:768});
  await page.goto(base+"/admissions/answers.html?topic=painted-cube&level=advanced");await visible(page,".book-item");assert.equal(await page.locator(".book-item").count(),10);assert.equal(await page.locator(".book-solution .answer-figure svg").count(),10);
  await page.goto(base+"/admissions/answers.html?topic=ordering");await visible(page,".book-item");assert.equal(await page.locator(".book-solution .answer-figure svg").count(),10);console.log("Venn construction, cube and ordering worked solutions verified.");
  await page.goto(base+"/admissions/#technique");await page.reload();await page.locator('[data-math-topic="reverse-line"]').click();await page.locator("#math-start").click();await visible(page,"#technique-tool");
  await page.locator("#tool-check").click();assert.equal(await page.locator("#math-answer").isVisible(),false);
  for(const [id,n] of Object.entries({wholeTicks:4,knownTicks:1,perTick:8})){const input=page.locator('[data-tool-field="'+id+'"]');await input.fill(String(n));await input.press("Tab")}
  await page.locator("#tool-check").click();await visible(page,"#math-answer");await page.locator("#answer-input").fill("32");await page.locator("#answer-form button").click();await visible(page,"#math-solution");await visible(page,"#solution-details svg");
  await page.setViewportSize({width:320,height:740});await noOverflow(page,"double number line 320");await page.setViewportSize({width:1024,height:768});
  for(const [topic,answer] of [["sliding-area","24"],["rotation-path","4.71"],["prism-cut","160"],["water-level","10"]]){
    await page.goto(base+"/admissions/#exam");await page.reload();await page.locator('[data-math-topic="'+topic+'"]').click();await page.locator("#math-start").click();await page.locator("#answer-input").fill(answer);await page.locator("#answer-form button").click();await visible(page,"#math-solution");await visible(page,"#solution-details svg");
    assert.ok((await page.locator("#solution-answer").textContent()).includes(answer));
  }
  await page.goto(base+"/admissions/answers.html?topic=prism-cut&level=advanced");await visible(page,".book-item");assert.equal(await page.locator(".book-item").count(),10);assert.equal(await page.locator(".book-solution .answer-figure svg").count(),10);
  console.log("Double number line construction, four spatial topics and answer figures verified.");
  await page.goto(base+"/admissions/#science");await page.reload();await visible(page,"#science-filters");assert.equal(await page.locator("[data-science-id]").count(),19);await page.locator('[data-science-filter="earth"]').click();assert.equal(await page.locator("[data-science-id]").count(),4);await page.locator('[data-science-id="strata"]').click();await visible(page,"#science-extra-materials table");
  for(const answer of ["3","39","1"]){await page.locator("#science-answer").fill(answer);await page.locator("#science-form button").click();await page.locator("#science-next").click()}await page.locator("#written").fill("標高が異なる。Aは39m、Bは40m。同じ噴火の火山灰を対応させる。");await page.locator("#show-rubric").click();await visible(page,"#written-reason");await page.locator("#science-next").click();await visible(page,"#science-result");assert.ok((await page.locator("#science-score").textContent()).includes("3 / 3問"));
  await page.goto(base+"/admissions/answers.html?mode=science&case=strata");await visible(page,"#book-material table");assert.equal(await page.locator("#book-material table").count(),2);assert.equal(await page.locator(".book-item").count(),4);await page.locator('[data-book-science-filter="chemistry"]').click();assert.equal(await page.locator("[data-book-topic]").count(),3);await page.locator('[data-book-topic="crystal-recovery"]').click();assert.equal(await page.locator("#book-material table").count(),2);assert.equal(await page.locator(".book-item").count(),4);assert.ok((await page.locator("#book-items").textContent()).includes("37.5g"));
  await page.goto(base+"/admissions/#science");await page.reload();await page.locator('[data-science-filter="multi"]').click();assert.equal(await page.locator("[data-science-id]").count(),9);await page.setViewportSize({width:320,height:740});await noOverflow(page,"science filters 320");await page.setViewportSize({width:1024,height:768});console.log("Science domain filters, multi-source strata exercise and crystal answer book verified.");
  console.log("Educational journeys completed; offline scope and control tested separately.");
  assert.deepEqual(errors,[],"no browser runtime errors");
  console.log("Browser QA: six viewports, grade and review state, search, 120 lab + 270 foundation + 70 mixed + 10 focused review questions, reproducible 20-question worksheet and 4/2-page PDFs.");
  await context.close();
 }finally{await browser?.close();await new Promise(resolve=>server.close(resolve))}
});
