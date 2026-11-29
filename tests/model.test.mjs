import test from "node:test";
import assert from "node:assert/strict";
import {mismatch} from "../src/models/thermal.ts";
test("ppm/K × ΔT and mm → µm",()=>assert.deepEqual(mismatch(17,4,100,10),{strain:1300,length:13}));
test("cooling sign",()=>assert.equal(mismatch(17,4,-100,10).length,-13));
test("equal CTE",()=>assert.equal(mismatch(4,4,100,10).strain,0));
test("zero excursion",()=>assert.equal(mismatch(17,4,0,10).length,0));
test("swap CTE and double length",()=>assert.equal(mismatch(4,17,100,20).length,-26));
test("invalid input and overflow",()=>{for(const args of [[NaN,4,1,1],[17,4,Infinity,1],[17,4,1,0],[17,4,1,-2],[1e308,0,1e308,1]])assert.equal(mismatch(...args),null)});
