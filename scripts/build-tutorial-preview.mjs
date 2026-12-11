import {readFile,writeFile,mkdir,copyFile,stat} from "node:fs/promises";
import {resolve,join,dirname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
const root=resolve(fileURLToPath(new URL("../",import.meta.url))),out=resolve(process.env.TUTORIAL_OUTPUT||join(root,".tutorial-output")),overlay=join(out,"site-overlay"),site=join(out,"preview-site");
const read=(p)=>readFile(join(root,p),"utf8"),hash=bytes=>createHash("sha256").update(bytes).digest("hex");
const spec=JSON.parse(await read("guide/tutorials.json")),m=JSON.parse(await readFile(join(out,"manifest.json"),"utf8"));
const head=execFileSync("git",["rev-parse","HEAD"],{cwd:root,encoding:"utf8"}).trim();
assert.equal(m.sourceCommit,head,"video recording must use this exact checkout");assert.equal(m.version,spec.version);assert.deepEqual(m.videos.map(v=>v.id),spec.chapters.map(c=>c.id));assert.equal(m.videos.length,6);
const worker=await read("sw.js"),list=worker.split("const ASSETS=[")[1].split("];")[0],assets=[...list.matchAll(/"([^"]+)"/g)].map(x=>x[1]),media=[];
assert.ok(assets.includes("guide/tutorials.html")&&assets.includes("index.html"));
async function copy(from,to,path){assert.ok(!path.startsWith("/")&&!path.split("/").includes(".."),path);const dst=resolve(to,path);assert.ok(dst.startsWith(to+sep));await mkdir(dirname(dst),{recursive:true});await copyFile(join(from,path),dst)}
for(const path of [...assets,"catalog.json"])await copy(root,site,path);
for(const v of m.videos){assert.match(v.id,/^[a-z]+$/);assert.equal(v.file,"guide/media/"+v.id+".mp4");assert.equal(v.poster,"guide/media/"+v.id+".jpg");const movie=await readFile(join(overlay,v.file)),poster=await readFile(join(overlay,v.poster));assert.equal(movie.length,v.bytes);assert.equal(hash(movie),v.sha256);assert.equal(hash(poster),v.posterSha256);for(const p of [v.file,v.poster]){await copy(overlay,site,p);media.push(p)}}
const videoPage=await readFile(join(overlay,"guide/tutorials.html"),"utf8");assert.equal([...videoPage.matchAll(/<video\b/g)].length,6);assert.ok(!videoPage.includes("tv-pending"));for(const v of m.videos)assert.ok(videoPage.includes('src="./media/'+v.id+'.mp4"')&&videoPage.includes('poster="./media/'+v.id+'.jpg"'));
await writeFile(join(site,"guide/tutorials.html"),videoPage);
const previewWorker=worker.replace(/const VERSION="([^"]+)";/,'const VERSION="$1-video-preview";').replace("const ASSETS=[","const ASSETS=[\n"+media.map(p=>"  "+JSON.stringify(p)+",").join("\n")+"\n");assert.notEqual(previewWorker,worker);await writeFile(join(site,"sw.js"),previewWorker);
const cat=JSON.parse(await read("catalog.json"));cat.userGuide.tutorials.status="local-preview-media-integrated";cat.userGuide.tutorials.binaryPublication="not-approved";cat.userGuide.tutorials.offlineVideo="explicit-opt-in-preview-cache";cat.userGuide.tutorials.recordedCommit=m.sourceCommit;await writeFile(join(site,"catalog.json"),JSON.stringify(cat,null,2)+"\n");
await writeFile(join(site,"PREVIEW-README.txt"),"開発確認用サイトです。公開済みではありません。フォルダをローカルHTTPサーバーで配信してください（例：このフォルダで python -m http.server 8000）。http://localhost:8000/guide/tutorials.html から全6本を確認できます。オフライン利用はトップの明示的準備が必要です。外部教材の利用条件は別途確認してください。");
await writeFile(join(site,"tutorial-manifest.json"),JSON.stringify(m,null,2)+"\n");
console.log("Integrated local preview: "+assets.length+" base cache assets + "+media.length+" verified video/poster assets; source checkout unchanged.");
