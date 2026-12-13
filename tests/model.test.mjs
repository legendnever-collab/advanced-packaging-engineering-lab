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

import {inspect,initial} from '../src/models/inspection.ts'
const fa=(changes={})=>inspect({...initial,...changes})
test('M6 centre miss, tangent, orthogonal chords and B2 control',()=>{
  assert.equal(fa().width,0)
  assert.ok(fa({offset:-2}).tangent)
  assert.equal(fa({offset:-4}).width,10)
  assert.equal(fa({cut:'Y',offset:6}).width,4)
  assert.equal(fa({axis:'Y',offset:-4}).width,4)
  assert.equal(fa({corner:1,offset:4}).width,10)
  assert.equal(fa({site:'B2',offset:-4}).width,0)
})
test('M6 every chord stays within its pad for both axes and locations',()=>{
  for(const corner of [0,1])for(const axis of ['X','Y'])for(const cut of ['X','Y'])for(let offset=-12;offset<=12;offset++){
    const v=fa({corner,axis,cut,offset})
    assert.ok(Number.isFinite(v.width)&&v.width>=0&&Math.abs(v.along)+v.width/2<=v.pad)
  }
})
test('M6 Rayleigh limit, signed relative parallax and overlap',()=>{
  assert.ok(Math.abs(fa().res-0.671)<1e-9)
  assert.ok(fa({na:0.9}).res<fa({na:0.2}).res)
  assert.equal(fa({tilt:-30}).dx,-fa({tilt:30}).dx)
  assert.equal(fa().overlap,'부분 중첩')
  assert.equal(fa({tilt:-30}).overlap,'분리')
  assert.equal(fa({axis:'Y',tilt:15}).overlap,'전체 중첩')
})
test('M6 gate edge, timing shift, non-target echoes and re-registration',()=>{
  assert.ok(fa({shift:6}).hit&&!fa({shift:7}).hit)
  assert.ok(fa({shift:10,gate:70}).hit)
  assert.ok(fa({gate:18}).wrong&&fa({gate:88}).wrong)
  assert.match(fa({site:'B2'}).rows[2],/기준 반사/)
})
test('M6 invalid inputs never return a measurement',()=>{
  for(const p of [{na:NaN},{na:0},{tilt:31},{offset:16},{gate:11},{shift:Infinity}])assert.throws(()=>fa(p),RangeError)
})

import {design,analyze,effects,csv as doeCsv} from '../src/models/doe.ts'
const demo=design(731,0,'complete')
test('M7 randomized complete blocks and stable coupon IDs',()=>{
  assert.deepEqual(demo,design(731,0,'complete'))
  assert.notDeepEqual(demo,design(732,0,'complete'))
  for(const seed of [1,731,732,999999]){
    const runs=design(seed,0,'complete')
    assert.equal(new Set(runs.map(r=>r.id)).size,24)
    for(const lot of [1,2,3])for(const i of [0,1,2,3]){
      const cells=runs.filter(r=>r.lot===lot&&r.cell===i)
      assert.deepEqual(cells.map(r=>r.rep).sort(),[1,2])
    }
    assert.deepEqual(analyze(runs,'opens'),analyze(demo,'opens'))
  }
})
test('M7 simple effects, main effects, difference-in-differences and AB convention',()=>{
  assert.deepEqual(analyze(demo,'opens').fx,{low:-5,high:-1,A:-3,B:4,AB:2,difference:4})
  assert.equal(analyze(design(3,1,'complete'),'opens').fx.AB,0)
  assert.equal(analyze(design(3,2,'complete'),'opens').fx.A,0)
  assert.equal(analyze(design(3,2,'complete'),'opens').fx.AB,5)
  assert.ok(Math.abs(analyze(demo,'gap').fx.A+1.6)<1e-9)
  assert.equal(analyze(demo,'section').cells[2].mean,400/6)
})
test('M7 block contrasts average to pooled contrasts',()=>{
  for(const m of ['gap','opens','section'])for(const f of ['A','B','AB']){
    const pooled=analyze(demo,m).fx[f]
    const mean=[1,2,3].reduce((n,l)=>n+analyze(demo.filter(r=>r.lot===l),m).fx[f],0)/3
    assert.ok(Math.abs(pooled-mean)<1e-10)
  }
})
test('M7 missing response withholds only affected contrasts, reread never increases n',()=>{
  const lost=design(731,0,'missing'),back=design(731,0,'recovered')
  assert.equal(analyze(lost,'opens').fx,null)
  assert.equal(analyze(lost,'opens').cells[3].n,5)
  assert.deepEqual(analyze(lost,'gap'),analyze(demo,'gap'))
  assert.deepEqual(analyze(back,'opens'),analyze(demo,'opens'))
  assert.deepEqual(back.map(r=>r.id),demo.map(r=>r.id))
  assert.equal(back.filter(r=>r.status==='recovered').length,1)
  assert.match(doeCsv(lost,731,0),/,,[01],missing/)
  assert.equal(doeCsv(back,731,0).split('\n').length,25)
})
test('M7 malformed designs, incomplete or duplicate data',()=>{
  assert.throws(()=>effects([0,1,NaN,0]))
  for(const seed of [-1,0,0.5,1000000])assert.throws(()=>design(seed,0,'complete'))
  assert.equal(analyze([...demo,demo[0]],'opens').fx,null)
  assert.equal(analyze(demo.slice(1),'opens').fx,null)
})

import {cases,gaussian,review,summary} from '../src/models/decision.ts'
const reviewPair=(i=0,d=0,w=3)=>cases[i].rows.map(r=>review(r,d,w))
test('M8 equal Gaussian and offset symmetry',()=>{
 assert.equal(gaussian(0,3),0)
 assert.ok(Math.abs(gaussian(3,3)-4.342944819)<1e-8)
 assert.equal(gaussian(-1,3),gaussian(1,3))
 assert.equal(gaussian(1,6)*4,gaussian(1,3))
})
test('M8 identical rigid displacement cancels',()=>{
 const r=cases[0].rows[0]
 assert.equal(review({...r,pic:6,fau:6},0,3).values[3],0)
 assert.equal(review({...r,pic:3,fau:2},-1,3).delta,0)
})
test('M8 baseline, cooling, fixture and optical redesign',()=>{
 assert.deepEqual([0,1,2,3].map(i=>reviewPair(i).map(r=>r.verdict)),[
 ['검증 후보','조건 이탈'],['검증 후보','조건 이탈'],['조건 이탈','검증 후보'],['검증 후보','판단 보류']])
 assert.equal(summary(reviewPair(0,0,5)),'두 후보 모두 후속 검증 가능')
 assert.equal(summary(reviewPair(0,2)),'두 후보 모두 조건 재설계')
 assert.equal(summary(reviewPair(3,2)),'기록 보완 후 재검토')
})
test('M8 no compensation and missing is not zero',()=>{
 const b=reviewPair(3)[1]
 assert.equal(b.delta,null);assert.equal(b.values[3],null)
 assert.deepEqual(review({eye:8,hot:90,joint:2,pic:0,fau:0},0,3).status,Array(4).fill('충족'))
 assert.equal(review({...cases[3].rows[1],hot:91},0,3).verdict,'조건 이탈')
 assert.equal(reviewPair(1,0,6)[1].verdict,'조건 이탈')
})
test('M8 invalid inputs',()=>{
 for(const x of [0,-2,NaN,Infinity])assert.throws(()=>gaussian(0,x),RangeError)
 assert.throws(()=>review(cases[3].rows[1],NaN,2),RangeError)
 assert.throws(()=>review({...cases[1].rows[1],joint:-2},0,2),RangeError)
})

import {board,controls} from '../src/models/blackboard.ts'
test('Deep 01 · series resistance vs current density',()=>{
 assert.equal(board(1,50)[1],'1.050 배')
 assert.match(board(1,50)[3],/2.00배/)
 assert.equal(board(1,100)[1],'1.000 배')
})
test('Deep 02 · floor tracks, no fictitious trailing gap',()=>{
 assert.equal(board(2,310)[1],'31개')
 assert.equal(board(2,315)[1],'32개')
})
test('Deep 03 · radial clearance sign and tangency',()=>{
 assert.equal(board(3,4)[1],'2.0 µm')
 assert.equal(board(3,6)[1],'0.0 µm')
 assert.equal(board(3,8)[1],'-2.0 µm')
})
test('Deep 04 · bottom clear and side etch bounds',()=>{
 assert.match(board(4,.5)[3],/남는/)
 for(const x of [.6,1])assert.match(board(4,x)[3],/동시에/)
 assert.match(board(4,1.1)[3],/미달/)
})
test('Deep 05 · annulus and filled limit',()=>{
 assert.equal(board(5,4)[1],'2.78 배')
 assert.equal(board(5,20)[1],'1.00 배')
})
test('Deep 06 · approach clips at zero, no inferred wetting',()=>{
 assert.equal(board(6,3)[1],'1.0 µm')
 assert.equal(board(6,6)[1],'0.0 µm')
})
test('Deep 07 · mm to µm and geometric shear',()=>{
 assert.equal(board(7,8)[1],'4.00 µm')
 assert.match(board(7,8)[3],/8.0%/)
 assert.equal(board(7,0)[1],'0.00 µm')
})
test('Deep 08 · match existing A3 section model',()=>{
 for(const d of [0,1,1.5,2,3]) assert.equal(parseFloat(board(8,d)[1]),Number(inspect({...initial,offset:-4+d}).width.toFixed(2)))
})
test('Deep 09 · weighted contrast changes sign without changing design',()=>{
 assert.deepEqual([0,50,80,100].map(x=>parseFloat(board(9,x)[1])),[-5,0,3,5])
})
test('Deep 10 · inverse displacement recovers 0.5 dB within display precision',()=>{
 for(const w of [1,3,5,6])assert.ok(Math.abs(gaussian(parseFloat(board(10,w)[1]),w)-.5)<.002)
})
test('Deep · every allowed step finite and invalid inputs rejected',()=>{
 assert.equal(controls.length,10)
 controls.forEach(([,lo,hi,step],i)=>{
  for(const x of [lo-step,hi+step,NaN,Infinity]) assert.throws(()=>board(i+1,x),RangeError)
  for(let j=0;j<=Math.round((hi-lo)/step);j++)assert.doesNotMatch(board(i+1,Number((lo+j*step).toFixed(2))).join(' '),/NaN|Infinity|undefined/)
 })
 assert.throws(()=>board(11,0),RangeError)
})

import {controls as equipmentControls, machines, readings} from '../src/models/equipment.ts'
test('Equipment models reject nonfinite and out-of-range inputs',()=>{
  for(const m of machines){
    for(const bad of [NaN,Infinity,equipmentControls[m].min-1,equipmentControls[m].max+1]){
      assert.throws(()=>readings(m,bad),RangeError)
    }
  }
})
test('Equipment coupons reproduce the stated geometry, charge and removal rates',()=>{
  const values=(m,v)=>readings(m,v).map(r=>r.value)
  assert.equal(values('sputter',10)[0],100)
  assert.ok(Math.abs(values('sputter',35)[0]-57.126)<0.001)
  const [a,b]=values('plating',65)
  const [c,d]=values('plating',50)
  assert.ok(Math.abs(a+b-c-d)<1e-12 && Math.abs(b/a-65/35)<1e-12)
  assert.deepEqual(values('exposure',0.4),values('exposure',0.2).map((x,i)=>x/(i?4:2)))
  assert.deepEqual(values('cmp',40),[40,12])
  assert.equal(values('bonding',0.1)[1],0)
  assert.ok(Math.abs(values('bonding',0.6)[1]-2.8)<0.00001)
})

import {example as exampleMaps} from '../content/book/comparison.ts'
import {assess, exportMaps, readMaps, rotated, sites as mapSites} from '../src/models/comparison.ts'
test('Paired maps distinguish stage, design, symmetry and inconsistent maps',()=>{
  const expected={
    sputter:['tool','sample'],plating:['tool','sample'],exposure:['sample','ambiguous'],
    cmp:['sample','tool'],bonding:['tool','mixed']
  }
  for(const kind of machines){
    const data=exampleMaps(kind)
    const result=assess(data).comparison
    assert.deepEqual([result.A.result,result.B.result],expected[kind])
    const [header,...rows]=exportMaps(kind,data).split('\r\n')
    assert.deepEqual(readMaps('\uFEFF'+[header,...rows.reverse()].join('\n'),kind),data)
  }
  mapSites.forEach((_,i)=>assert.equal(rotated(rotated(i)),i))
  assert.equal(mapSites[rotated(2)],'C1')
})
test('Rotation threshold includes touching intervals and excludes incomplete or invalid entries',()=>{
  const data=exampleMaps('plating')
  data.grid.A180[0]='9.4'
  assert.equal(assess(data).comparison.A.result,'tool')
  data.grid.A180[0]='9.4001'
  assert.equal(assess(data).comparison.A.result,'mixed')
  for(const bad of ['', '-1','0.00001','1e300','10000','NaN','=1+2']){
    data.grid.A180[0]=bad
    assert.ok(assess(data).error)
  }
  assert.ok(assess({...exampleMaps('cmp'),uncertainty:'0'}).error)
})
test('Map import rejects wrong process, mismatched conditions, units, duplicate or missing records',()=>{
  const csv=exportMaps('plating',exampleMaps('plating'))
  const rows=csv.split('\r\n')
  for(const bad of [rows.slice(0,-1).join('\n'),csv+'\n'+rows[1],csv.replace('um','nm'),
    csv.replace('SeedTop','Base'),csv.replace('Cu_Glass','Cu'),csv.replace('TestKey01','Alt'),
    csv.replace('0.1,2','0.2,2'),csv.replace('0.1,2','0.1,3'),csv.replace('plating','cmp'),
    csv.replace('A,0,A1','A,90,A1'),csv.replace('9.2,','='+'3,')]){
    assert.throws(()=>readMaps(bad,'plating'))
  }
})
