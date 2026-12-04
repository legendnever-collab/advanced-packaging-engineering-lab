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

import {free,barStress} from '../src/models/reliability.ts'
import {pair,plans,sources} from '../content/book/reliability.ts'
test('M5: zero, Tg and published inputs integrated by segment',()=>{
  assert.equal(free(pair,20,20,10).um,0)
  assert.deepEqual(free(pair,20,78,10),{below:3059.5,above:0,strain:3059.5,um:30.595})
  assert.deepEqual(free(pair,20,100,10),{below:3059.5,above:4130.5,strain:7190,um:71.9})
})
test('M5: reversibility, length scaling, high-only and zero mismatch',()=>{
  assert.equal(free(pair,100,20,10).um,-71.9)
  assert.equal(free(pair,20,100,20).um,143.8)
  assert.equal(free(pair,80,90,10).strain,1877.5)
  assert.equal(free({glass:4,cold:4,hot:4,tg:55},20,100,10).um,0)
})
test('M5: free vs fully blocked bar, compressive sign and stiffness',()=>{
  assert.ok(barStress(10,0)===0)
  assert.equal(barStress(3,0.5),-1.5)
  assert.equal(barStress(10,1),-10)
})
test('M5: reject invalid ranges and overflow',()=>{
  for(const v of [NaN,Infinity,-1,0]) assert.equal(free(pair,20,100,v),null)
  assert.equal(free(pair,20,1e308,3),null)
  assert.equal(free({...pair,cold:NaN},20,90,3),null)
  for(const [e,r] of [[0,1],[4,-1],[5,1.1],[NaN,1],[2,NaN]])assert.equal(barStress(e,r),null)
})
test('V5: identifiers, source indices, DOE completeness',()=>{
  const {assets}=JSON.parse(readFileSync(new URL('../illustrations/reliability/manifest.json',import.meta.url)))
  assert.deepEqual(assets.map(a=>a.id),['RL01','RL02','RL03'])
  for(const a of assets)assert.ok(a.frames.length===3&&a.refs.every(i=>sources[i-1][2].startsWith('https://')))
  assert.equal(plans.length,3)
  for(const p of plans)for(const key of ['split','response','refute','fixed','confound','hypothesis'])assert.ok(p[key])
})
