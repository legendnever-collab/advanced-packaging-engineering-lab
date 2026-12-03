import test from "node:test";
import assert from "node:assert/strict";
import {mismatch} from "../src/models/thermal.ts";
test("ppm/K × ΔT and mm → µm",()=>assert.deepEqual(mismatch(17,4,100,10),{strain:1300,length:13}));
test("cooling sign",()=>assert.equal(mismatch(17,4,-100,10).length,-13));
test("equal CTE",()=>assert.equal(mismatch(4,4,100,10).strain,0));
test("zero excursion",()=>assert.equal(mismatch(17,4,0,10).length,0));
test("swap CTE and double length",()=>assert.equal(mismatch(4,17,100,20).length,-26));
test("invalid input and overflow",()=>{for(const args of [[NaN,4,1,1],[17,4,Infinity,1],[17,4,1,0],[17,4,1,-2],[1e308,0,1e308,1]])assert.equal(mismatch(...args),null)});

import {readFileSync} from 'node:fs'
import {readCoupon,contrast} from '../src/models/coupon.ts'
const csv=readFileSync(new URL('../content/book/coupon-example.csv',import.meta.url),'utf8')
function compare(data){
  const {sites}=readCoupon(data)
  return contrast(sites[2],sites[4])
}
test('Coupon: LR, nm to µm and sign of the gap',()=>{
  const {sites}=readCoupon(csv)
  assert.equal(sites[2].readings.height.raw,'A1 · LR')
  assert.equal(sites[2].readings.height.um,18)
  assert.equal(sites[2].readings.height.U,0.3)
  assert.equal(sites[7].readings.gap.um,-0.1)
  assert.deepEqual(compare(csv),{reasons:[],height:'낮음',gap:'높음'})
})
test('Coupon: quoted UTF-8 BOM, CRLF, arbitrary row order, UD',()=>{
  const [first,...rows]=csv.trim().split('\n')
  const result=rows.reverse().map(line=>{
    const f=line.split(',')
    if(f[9]==='gap'){f[4]=String(4-Number(f[4])); f[6]='UD'}
    return f.map(t=>'"'+t+'"').join(',')
  })
  const input='\ufeff'+[first,...result].join('\r\n')
  assert.equal(readCoupon(input).sites[2].readings.gap.raw,'C3 · UD')
  assert.deepEqual(compare(input),compare(csv))
})
test('Coupon: full missing site, partial cut and unstable reference',()=>{
  const {sites}=readCoupon(csv.split('\n').filter(x=>!x.includes(',B3,')).join('\n'))
  assert.equal(sites[5].issues.length,4)
  assert.deepEqual(sites[6].issues,['단면 누락'])
  for(const [i,j] of [[5,4],[6,4],[4,2],[2,2]]){
    const verdict=contrast(sites[i],sites[j])
    assert.ok(verdict.reasons.length)
    assert.equal(verdict.height,undefined)
  }
})
test('Coupon: reject mixed grids, ambiguous IDs, duplicate rows, invalid units and flips',()=>{
  for(const input of [csv+csv.split('\n')[1],csv.replace('DEMO-01','OTHER'),csv.replace('3,3,A1','4,3,A1'),
    csv.replace('A1,1,3','A1,1,1'),csv.replace('A1,1,3','A1,0,3'),csv.replace('LR','XX'),
    csv.replace('nm','mm'),csv.replace('height','other'),csv.replace('stable,,,','stable,um,,'),
    csv.replace('1,3,LR','1,1,none'),csv.replace('coupon','code'),csv.replace('RUN-01','run,1')])
    assert.throws(()=>readCoupon(input))
})
test('Coupon: no inference across datum or condition mismatch, invalid numeric data or k',()=>{
  for(const input of [csv.replaceAll('DIE-REF,RUN-01,height,18000','REF2,RUN-01,height,18000'),
    csv.replaceAll(/(,A3,.*?),RUN-01/g,'$1,RUN-02'),csv.replace('18000,nm,300,2','18000,nm,300,3'),
    ...['','-1','NaN','Infinity','1e999','0x10'].map(v=>csv.replace('18000',v)),
    ...['0','','-3','Infinity'].map(v=>csv.replace('18000,nm,300','18000,nm,'+v))]){
    assert.ok(compare(input).reasons.length)
    assert.equal(compare(input).gap,undefined)
  }
})
test('Coupon: overlap or touching boundaries remain unresolved',()=>{
  for(const h of ['19400','19900','20600']) assert.equal(compare(csv.replace('18000',h)).height,'구간 겹침')
  assert.equal(compare(csv.replace('18000','20601')).height,'높음')
})
