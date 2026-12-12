import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {renderPortal} from "../src/render.mjs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const c=JSON.parse(read("catalog.json")), lessons=c.grades.flatMap(g=>g.lessons);
test("all 6 grades and all 85 source pages",()=>{assert.deepEqual(c.grades.map(g=>g.lessons.length),[13,17,7,14,20,14]);assert.equal(lessons.length,85);assert.equal(new Set(lessons.map(x=>x.id)).size,85);assert.equal(new Set(lessons.map(x=>x.url)).size,85)});
test("all links, source pins and metadata",()=>{for(const g of c.grades){assert.match(g.commit,/^[a-f0-9]{40}$/);for(const l of g.lessons){assert.equal(l.grade,g.grade);assert.match(l.file,/^[a-z0-9.-]+\.html$/);assert.equal(l.url,`https://kou-no1.github.io/math-portal-0${g.grade}/${l.file}`);assert.match(l.sourceBlob,/^[a-f0-9]{40}$/);assert.ok(l.bytes>0);assert.ok(c.topics.some(t=>t.id===l.topic));assert.equal(l.rightsStatus,"unverified");assert.equal(l.migrationStatus,"linked")}}});
test("rendered artifact matches the catalog and template",()=>{const html=renderPortal(c,read("src/template.html"));assert.equal(html,read("index.html"));assert.equal([...html.matchAll(/data-lesson-id="/g)].length,85);for(const l of lessons)assert.ok(html.includes('href="'+l.url+'"'));assert.ok(!html.includes("{{"));});
