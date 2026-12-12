import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import M from "../src/learning-model.js";
const c=JSON.parse(readFileSync(new URL("../catalog.json",import.meta.url),"utf8"));
test("grade guidance references only existing same-grade lesson IDs and real modules",()=>{assert.equal(c.gradeGuidance.length,6);for(const g of c.gradeGuidance){assert.equal(g.alignmentStatus,"recommended");const known=c.grades.find(x=>x.grade===g.grade).lessons.map(x=>x.id);assert.equal(new Set(g.recommended).size,3);assert.ok(g.recommended.every(x=>known.includes(x)));assert.ok(g.moduleIds.every(x=>c.originalModules.some(m=>m.id===x)));assert.equal(M.recommendation(g.recommended,[]),g.recommended[0]);assert.equal(M.recommendation(g.recommended,[g.recommended[0]]),g.recommended[1]);assert.equal(M.recommendation(g.recommended,g.recommended),g.recommended[0])}});
test("selected grade is independent of review marks; invalid values do not create a grade",()=>{for(let g=1;g<=6;g++)assert.equal(M.parseGrade(JSON.stringify({schemaVersion:1,grade:g})),g);for(const s of ["{","null",'{"schemaVersion":1,"grade":0}','{"schemaVersion":1,"grade":"3"}','{"schemaVersion":2,"grade":3}'])assert.equal(M.parseGrade(s),null)});
test("grade-first home and every grade guide render",()=>{const h=readFileSync(new URL("../index.html",import.meta.url),"utf8");assert.ok(h.indexOf('id="grades-heading"')<h.indexOf('class="map-entry'));assert.equal([...h.matchAll(/data-grade-guide="/g)].length,6);assert.equal([...h.matchAll(/data-guide-lesson="/g)].length,18)});
