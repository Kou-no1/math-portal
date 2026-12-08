// Local-only staging helper. Do not run until copying and republication rights have been verified.
import {readFileSync,writeFileSync,mkdirSync,mkdtempSync,renameSync,rmSync,existsSync} from "node:fs";
import {join,resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
const args=process.argv.slice(2);
const idx=args.indexOf("--source-root");
if(!args.includes("--rights-confirmed")||idx<0||!args[idx+1]||args[idx+1].startsWith("--"))throw Error("After rights approval: node scripts/import-legacy.mjs --source-root /path/to/clones --rights-confirmed");
const root=fileURLToPath(new URL("../",import.meta.url));
const sourceRoot=resolve(args[idx+1]);
const catalog=JSON.parse(readFileSync(join(root,"catalog.json"),"utf8"));
const dest=join(root,"legacy");if(existsSync(dest))throw Error("legacy already exists; refusing overwrite");
const stage=mkdtempSync(join(root,".legacy-stage-"));
try{
 for(const g of catalog.grades){
  const repo=join(sourceRoot,g.repository.split("/")[1]);
  const git=(...a)=>execFileSync("git",["-C",repo,...a],{maxBuffer:64*1024*1024});
  if(git("rev-parse",g.commit+"^{commit}").toString().trim()!==g.commit)throw Error("Source revision mismatch "+repo);
  const inventory=git("ls-tree","-r","--name-only",g.commit).toString().trim().split("\n").filter(p=>p!=="index.html").sort();
  const expected=g.lessons.map(l=>l.file).sort();
  if(JSON.stringify(inventory)!==JSON.stringify(expected))throw Error("Source inventory mismatch "+repo);
  const dir=join(stage,"grade-"+g.grade);mkdirSync(dir);
  for(const l of g.lessons){
   if(!/^[a-z0-9.-]+\.html$/.test(l.file))throw Error("Unsafe filename "+l.file);
   const data=git("show",g.commit+":"+l.file);
   const blob=createHash("sha1").update("blob "+data.length+"\0").update(data).digest("hex");
   if(data.length!==l.bytes||blob!==l.sourceBlob)throw Error("Blob integrity failed "+l.id);
   writeFileSync(join(dir,l.file),data,{flag:"wx"});
  }
 }
 renameSync(stage,dest);
 console.log("Staged legacy HTML locally; links remain unchanged. Review dependencies, attribution, storage, navigation and publication rights before committing or switching URLs.");
}catch(e){rmSync(stage,{recursive:true,force:true});throw e}
