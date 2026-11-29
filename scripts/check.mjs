import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const read=f=>JSON.parse(readFileSync(new URL("../"+f,import.meta.url)));
const k=read("content/knowledge.json"),lessons=read("content/lessons.json"),refs=read("content/references.json"),assets=read("illustrations/manifest.json");
function ids(rows){const out=new Set(rows.map(r=>r.id));assert.equal(out.size,rows.length,"duplicate id");return out}
const targets={referenceIds:ids(refs),materialIds:ids(k.materials),processIds:ids(k.steps),failureIds:ids(k.failures)};
const diagrams=ids(assets);ids(lessons);ids(k.decisions);ids(k.architectures);
for(const r of [...k.architectures,...k.steps,...k.failures,...lessons]){
 assert.ok(r.referenceIds.length);
 for(const [field,set] of Object.entries(targets))for(const id of r[field]||[])assert.ok(set.has(id),r.id+" → "+id);
 if(r.assetId)assert.ok(diagrams.has(r.assetId));
}
for(const l of lessons){assert.ok(targets.processIds.has(l.id));for(const s of l.sections)assert.ok(s.title&&s.text)}
for(const r of refs){for(const key of ["id","title","kind","locator","url","scope","limit"])assert.ok(r[key]);assert.equal(new URL(r.url).protocol,"https:")}
for(const d of k.decisions){assert.ok(targets.failureIds.has(d.failureId));assert.ok(d.choices.length>=2&&d.choices.every(c=>c.length===2&&c.every(Boolean)))}
for(const [term,alias,def,route] of k.glossary)assert.ok(term&&alias&&def&&(targets.processIds.has(route)||["lab","architecture","failure","failure/fail-void"].includes(route)));
for(const a of assets)for(const ext of ["svg","png"])assert.ok(existsSync(new URL("../illustrations/"+ext+"/"+a.id+"."+ext,import.meta.url)));
assert.deepEqual(k.steps.map(s=>s.assetId),["M0-X01","M0-X02","M0-X03","M0-X04","M0-X05","M0-X06"]);
assert.ok(targets.referenceIds.has(read("content/thermal.json").formulaRef));
console.log("Validated",k.steps.length,"steps,",lessons.length,"lessons,",refs.length,"references,",diagrams.size,"assets,",k.glossary.length,"terms.");
