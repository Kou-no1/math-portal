import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import model from "../src/learning-model.js";
const c=JSON.parse(readFileSync(new URL("../catalog.json",import.meta.url),"utf8"));
const ids=c.grades.flatMap(g=>g.lessons.map(l=>l.id));
const paths=c.learningPaths.map(p=>p.id),topics=c.topics.map(t=>t.id);
test("12 curated learning routes cover all 85 existing lessons without duplicates within a route or grade regression",()=>{
 const v=model.validatePaths(c);assert.deepEqual(v.errors,[]);assert.equal(v.covered,85);assert.equal(v.pathCount,12)
});
test("path references are validated",()=>{const bad=structuredClone(c);bad.learningPaths[0].steps.push("missing");assert.ok(model.validatePaths(bad).errors.includes("unknown lesson: missing"))});
test("routing retains existing grade, topic and search routes and supports shareable course links",()=>{
 for(const [hash,type,value] of [["#grade-3","grade","3"],["#topic-area","topic","area"],["#search="+encodeURIComponent("分数"),"search","分数"],["#map","map",""],["#path-fractions","path","fractions"],["#path-bad","home",""],["#search=%E0%A4%A","home",""],["#grade-9","home",""]])assert.deepEqual(model.parseRoute(hash,paths,topics),{type,value})
});
test("review marks filter invalid IDs, deduplicate, and recover from invalid storage",()=>{
 assert.deepEqual(model.parseMarks('{"schemaVersion":1,"ids":["g2-16bunsu","g2-16bunsu","bad",null]}',ids),["g2-16bunsu"]);
 for(const s of ["{","null",'{"schemaVersion":2,"ids":["g2-16bunsu"]}'])assert.deepEqual(model.parseMarks(s,ids),[]);
 assert.deepEqual(model.updateMarks([],"g2-16bunsu",true,ids),["g2-16bunsu"]);
 assert.deepEqual(model.updateMarks(["g2-16bunsu"],"g2-16bunsu",false,ids),[]);
 assert.deepEqual(model.updateMarks([],"bad",true,ids),[])
});
test("rendered path cards, panels, and all route steps have valid references",()=>{
 const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
 assert.equal([...html.matchAll(/data-path-card="/g)].length,12);
 assert.equal([...html.matchAll(/data-path-panel="/g)].length,12);
 assert.equal([...html.matchAll(/data-review-id="/g)].length,c.learningPaths.reduce((n,p)=>n+p.steps.length,0));
 for(const p of c.learningPaths){assert.ok(html.includes('href="#path-'+p.id+'"'));assert.ok(html.includes('data-path-panel="'+p.id+'"'))}
 for(const id of ids)assert.ok(html.includes('data-review-id="'+id+'"'))
});
