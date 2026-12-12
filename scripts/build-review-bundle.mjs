import assert from "node:assert/strict";
import {readFile,writeFile,mkdir,readdir,copyFile,rm} from "node:fs/promises";
import {resolve,join,dirname,sep} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {createHash} from "node:crypto";
const sha=b=>createHash("sha256").update(b).digest("hex");
const json=(dir,path)=>readFile(join(dir,path),"utf8").then(JSON.parse);
const validPath=p=>typeof p==="string"&&p.length>0&&!p.startsWith("/")&&!p.includes("\\")&&!p.split("/").some(x=>!x||x==="."||x==="..");
async function inventory(dir,prefix=""){
 const out=[];
 for(const e of (await readdir(dir,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){
  const p=prefix+e.name;assert.ok(validPath(p),p);
  if(e.isDirectory())out.push(...await inventory(join(dir,e.name),p+"/"));
  else{assert.ok(e.isFile(),"regular file required: "+p);const b=await readFile(join(dir,e.name));out.push({path:p,bytes:b.length,sha256:sha(b)})}
 }return out
}
export function validateProvenance({preview,video,print,links},head,checkout,runId){
 assert.match(head,/^[a-f0-9]{40}$/);assert.match(checkout,/^[a-f0-9]{40}$/);assert.match(runId,/^\d+$/);
 for(const m of [preview,video,print,links])assert.equal(m.sourceHead,head,"mixed source head");
 for(const m of [preview,video,print,links])assert.equal(m.sourceCommit,checkout,"mixed checkout");
 for(const m of [video,print,links])assert.equal(String(m.runId),runId,"mixed CI run");
 assert.equal(video.publication,"not-approved");assert.equal(links.publicationApproved,false);
}
export function validatePrint(print){
 assert.equal(print.checks,"passed");assert.equal(print.totalPages,168);assert.equal(print.expectedPages,168);assert.deepEqual(print.runtimeErrors,[]);
 assert.equal(print.reports.length,8);assert.equal(new Set(print.reports.map(b=>b.form+"-"+b.part)).size,8);
 for(const b of print.reports){assert.ok(["A","B"].includes(b.form)&&["questions","hints","answers","guide"].includes(b.part));assert.equal(b.file,"NRP1-"+b.form+"-"+b.part+".pdf");assert.equal(b.checks,"passed");assert.deepEqual(b.failures,[]);assert.equal(b.pages,b.part==="guide"?12:24);assert.equal(b.pages,b.expectedPages);assert.equal(b.actualPageMap.length,b.pages);assert.ok(b.actualPageMap.every((p,i)=>p.page===i+1&&p.markers.length===1&&p.questionIds.length>0))}
}
export function validateLinks(links,catalog){
 const lessons=catalog.grades.flatMap(g=>g.lessons),byId=new Map(lessons.map(q=>[q.id,q]));
 assert.equal(lessons.length,85);assert.equal(links.targets,85);assert.equal(links.rows.length,85);assert.equal(new Set(links.rows.map(q=>q.id)).size,85);
 assert.deepEqual(links.counts,{"html-reachable":85});assert.equal(links.publicationApproved,false);assert.equal(links.rights,"unverified");
 for(const q of links.rows){const source=byId.get(q.id);assert.ok(source);assert.equal(q.url,source.url);assert.equal(q.grade,source.grade);assert.equal(q.result,"html-reachable");assert.ok([200,206].includes(q.finalStatus));assert.equal(q.finalContentType,"text/html");const u=new URL(q.url);assert.ok(q.finalUrl===q.url||q.finalUrl==="https://manabitane.jp"+u.pathname);if(q.followed){assert.equal(q.finalUrl,"https://manabitane.jp"+u.pathname);assert.equal(q.chain.length,2)}else assert.equal(q.chain.length,1)}
}
export async function build(input,output,{head,checkout,runId}){
 const dirs={app:join(input,"app"),"print-review":join(input,"print-review"),"link-audit":join(input,"link-audit"),"geometry-visual":join(input,"geometry-visual"),"geometry-paper":join(input,"geometry-paper")},app=dirs.app;
 const preview=await json(app,"preview-integrity.json"),video=await json(app,"tutorial-manifest.json"),print=await json(dirs["print-review"],"manifest.json"),links=await json(dirs["link-audit"],"legacy-live-audit.json"),catalog=await json(app,"catalog.json");
 validateProvenance({preview,video,print,links},head,checkout,runId);validatePrint(print);validateLinks(links,catalog);
 const visual=await json(dirs["geometry-visual"],"manifest.json");assert.equal(visual.sourceHead,head);assert.equal(visual.sourceCommit,checkout);assert.equal(String(visual.runId),runId);assert.equal(visual.checks,"passed");assert.equal(visual.humanVisualReview,"pending");assert.equal(visual.screenshots.length,18);
 const original={};for(const [folder,dir] of Object.entries(dirs))original[folder]=await inventory(dir);
 const gp=await json(dirs["geometry-paper"],"manifest.json");assert.equal(gp.sourceHead,head);assert.equal(gp.sourceCommit,checkout);assert.equal(String(gp.runId),runId);assert.equal(gp.checks,"passed");assert.equal(gp.totalPages,85);assert.equal(gp.plans,64);assert.equal(gp.tangramPages,17);assert.equal(gp.mazePages,4);assert.equal(gp.publicationApproved,false);assert.equal(gp.humanVisualReview,"pending");assert.equal(gp.physicalPrint,"pending");assert.equal(gp.reports.length,14);
 const gpMap=new Map(original["geometry-paper"].map(f=>[f.path,f])),names=new Set(),imageNames=new Set();for(const b of gp.reports){assert.ok(!names.has(b.file));names.add(b.file);assert.equal(b.ids.length,b.pages);assert.equal(b.images.length,b.pages);assert.equal(b.textBounds.length,b.pages);assert.ok(b.textBounds.every((p,i)=>p.page===i+1&&p.words>0&&p.minMarginPt>=25));assert.deepEqual(gpMap.get(b.file),{path:b.file,bytes:b.bytes,sha256:b.sha256});for(const im of b.images){assert.ok(!imageNames.has(im.path));imageNames.add(im.path);assert.deepEqual(gpMap.get(im.path),im)}}assert.equal(imageNames.size,85);assert.equal(gp.reports.reduce((n,b)=>n+b.pages,0),85);
 const aims=["position","direction","transform","compose","solid","area","route","create"];
 for(const aim of aims){const r=gp.reports.find(b=>b.file==="GL1-"+aim+".pdf");assert.ok(r&&r.kind==="lesson-plans");assert.deepEqual(r.ids,["class","home"].flatMap(c=>[5,10,20,45].map(m=>"GL1-"+aim+"-"+c+"-"+m)))}
 for(const [name,pages,kind] of [["TS1-pack-mono.pdf",9,"tangram"],["TS1-answers-mono.pdf",8,"tangram"],...["4-wall","5-checkpoints"].flatMap(id=>["questions","answers"].map(p=>["RM2-"+id+"-"+p+".pdf",1,"robot-maze"]))]){const r=gp.reports.find(b=>b.file===name);assert.ok(r&&r.kind===kind&&r.pages===pages);assert.equal(r.scaleMM,50);assert.equal(r.figureWidthsMM.length,pages)}
 assert.ok(!gpMap.has("partial-review.json"),"incomplete paper evidence may not enter RC2");assert.ok(gpMap.has("review-checklist.csv"));
 const expected=new Set(["geometry-guide","shape-start","shape-workshop","tangram-puzzle","tangram-studio","tangram-paper"].flatMap(s=>[320,390,1280].map(w=>s+"-"+w+".png"))),visualMap=new Map(original["geometry-visual"].map(f=>[f.path,f]));assert.equal(visualMap.size,19);for(const x of visual.screenshots){assert.ok(expected.delete(x.file),x.file);assert.equal(x.file,x.scene+"-"+x.viewportWidth+".png");assert.equal(x.horizontalOverflow,false);assert.equal(x.humanVisualReview,"pending");assert.deepEqual(visualMap.get(x.file),{path:x.file,bytes:x.bytes,sha256:x.sha256})}assert.equal(expected.size,0);
 assert.equal(new Set(preview.files.map(f=>f.path)).size,preview.files.length);
 const appMap=new Map(original.app.map(f=>[f.path,f]));assert.equal(appMap.size,preview.files.length+1);assert.ok(appMap.has("preview-integrity.json"));
 for(const f of preview.files){assert.ok(validPath(f.path));assert.deepEqual(appMap.get(f.path),f)}
 const expectedVideoIds=["grade","foundation","geometry","reasoning","admissions","paper","shapenav","tangram"];
 assert.deepEqual(video.videos.map(v=>v.id),expectedVideoIds);assert.deepEqual(catalog.userGuide.tutorials.chapters.map(v=>v.id),expectedVideoIds);assert.equal(video.version,"TV2");
 for(const v of video.videos){assert.equal(v.file,"guide/media/"+v.id+".mp4");assert.equal(v.poster,"guide/media/"+v.id+".jpg");assert.equal(appMap.get(v.file)?.sha256,v.sha256);assert.equal(appMap.get(v.poster)?.sha256,v.posterSha256);assert.equal(appMap.get(v.file)?.bytes,v.bytes)}
 for(const p of ["ability/shape-start.html","ability/shape-workshop.html","ability/shape-puzzle.html","admissions/geometry-check.html","start-preview.bat","launch-preview.py"])assert.ok(appMap.has(p),p);
 const printMap=new Map(original["print-review"].map(f=>[f.path,f]));assert.ok(printMap.has("visual-review-checklist.csv"));
 for(const b of print.reports){assert.equal(printMap.get(b.file)?.bytes,b.bytes);const images=original["print-review"].filter(f=>f.path.startsWith("grayscale/"+b.form+"-"+b.part+"/")&&f.path.endsWith(".png"));assert.equal(images.length,b.pages)}
 assert.equal(original["print-review"].filter(f=>f.path.endsWith(".png")).length,168);
 assert.ok(original["link-audit"].some(f=>f.path==="legacy-live-audit.csv"));
 assert.ok(output!==input&&!input.startsWith(output+sep)&&!output.startsWith(input+sep),"separate directories required");
 await rm(output,{recursive:true,force:true});await mkdir(output,{recursive:true});
 for(const [folder,files] of Object.entries(original))for(const f of files){const dst=join(output,folder,f.path);await mkdir(dirname(dst),{recursive:true});await copyFile(join(dirs[folder],f.path),dst)}
 const counts={appFiles:preview.files.length,videos:video.videos.length,pdfBooks:print.reports.length,pdfPages:print.totalPages,legacyHtmlReachable:links.targets,shapeStart:catalog.admissions.shapeStart.conditions,shapeWorkshop:catalog.admissions.shapeWorkshop.conditions,shapePuzzle:catalog.admissions.shapePuzzle.conditions,geometryPractice:catalog.admissions.geometryPractice.conditions,geometryScreenshots:visual.screenshots.length,tangramPaperFigures:catalog.admissions.tangramStudio.paperFigures,geometryPaperBooks:gp.reports.length,geometryPaperPages:gp.totalPages,lessonPlanConditions:gp.plans};
 const checklist=[["技術","同一CI・全6ジョブ","成功","run "+runId],["技術","アプリ整合性","成功",counts.appFiles+"ファイル"],["技術","動画・印刷・HTTP","成功","動画"+counts.videos+"本、PDF8冊168ページ＋図形紙教材14冊85ページ、85URLのHTML応答"],["教育","児童初見・教員による教材内容","未確認","学年との対応・図・式・解説・支援"],["実機","タッチ・キーボード・読み上げ","未確認","Windows/iPad/Android等"],["視覚","図形実画面18枚・動画全編・全紙面の細部","未確認","geometry-visual/ の3幅画像、字幕と操作、白黒実寸試し刷り"],["権利","旧85教材の動作・許諾・出典","未確認","HTTP応答とは別"],["公開","本番URL・PWA更新・既存記録隔離","未確認","実配信環境"],["公開","本番・公式掲載・販売承認","未承認","自動公開なし"]];
 const csv=s=>'"'+String(s).replaceAll('"','""')+'"';
 await writeFile(join(output,"review-checklist.csv"),"\uFEFF"+[["区分","項目","状態","確認内容","確認者","確認日","備考"],...checklist.map(r=>[...r,"","",""])].map(r=>r.map(csv).join(",")).join("\r\n")+"\r\n");
 await writeFile(join(output,"README-START.txt"),"\uFEFF算数アタック！ V3-RC2 統合確認パック\n開発確認用・公開未承認\nrun "+runId+"\nsource head "+head+"\nCI checkout "+checkout+"\n\nZIPをすべて展開し、app/start-preview.bat（Python 3.9以上）を起動してください。Mac/Linuxは app 内で python3 launch-preview.py。動画付きサイトはローカル限定。終了はCtrl+C。\nprint-review/ にPDF8冊と白黒画像、link-audit/ に85URLのCSV/JSON、geometry-visual/ に実際のブラウザー画面18枚、geometry-paper/ に図形指導案・タングラム・迷路のPDF14冊85ページ。review-checklist.csv は教員・実機・権利・公開承認の確認表です。\n自動検査は教育レビューや公開許可ではありません。既存外部教材には通信が必要。本番・既存データは変更しません。\n");
 const files=await inventory(output);
 const manifest={version:"V3-RC2",sourceHead:head,sourceCommit:checkout,runId,publicationApproved:false,humanReview:"pending",verified:counts,files};
 await writeFile(join(output,"bundle-integrity.json"),JSON.stringify(manifest,null,2)+"\n");console.log("RC2 verified bundle:",JSON.stringify(counts),files.length+1+" files; no deployment.");
 return manifest
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){assert.ok(process.env.RC2_INPUT&&process.env.RC2_OUTPUT&&process.env.RC2_HEAD&&process.env.GITHUB_SHA&&process.env.GITHUB_RUN_ID);await build(resolve(process.env.RC2_INPUT),resolve(process.env.RC2_OUTPUT),{head:process.env.RC2_HEAD,checkout:process.env.GITHUB_SHA,runId:process.env.GITHUB_RUN_ID})}
