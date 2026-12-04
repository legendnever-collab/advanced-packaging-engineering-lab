// Synthetic paired records. No geometry-to-performance or process fit.
export type Reading={eye:number,hot:number,joint:number,pic:number,fau:number|null}
export const cases=[
 {name:'기준 조립',rows:[{eye:9,hot:81,joint:1.2,pic:1.6,fau:1.2},{eye:15,hot:89,joint:1.7,pic:2.0,fau:0.8}]},
 {name:'냉각 제한',rows:[{eye:8,hot:88,joint:1.5,pic:2.1,fau:1.6},{eye:13,hot:97,joint:1.9,pic:2.7,fau:1.3}]},
 {name:'지그 변경',rows:[{eye:9,hot:81,joint:2.4,pic:1.5,fau:0.1},{eye:15,hot:89,joint:1.1,pic:1.6,fau:1.4}]},
 {name:'FAU 기록 누락',rows:[{eye:9,hot:81,joint:1.2,pic:1.6,fau:1.2},{eye:15,hot:89,joint:1.7,pic:2.0,fau:null}]}
] as const
export const paths=['전기','열','기계','광학']
export const labels=['A · 2.5D 병렬','B · 3D 로직 적층']
export const units=['ps','°C','µm','dB']
export const metrics=['D2D 시간 여유','최고 접합 온도','접점 상대 변위','정렬 추가 손실']
export const limits=[8,90,2,0.5]
export function gaussian(d:number,w:number){
 if(!Number.isFinite(d)||!Number.isFinite(w)||w<=0)throw RangeError('invalid mode')
 return (10/Math.LN10)*(d/w)**2
}
export function review(r:Reading,offset:number,w:number){
 if(![r.eye,r.hot,r.joint,r.pic,r.fau??0,offset,w].every(Number.isFinite)||w<=0||r.joint<0)throw RangeError('invalid input')
 const raw=r.fau===null?null:offset+r.pic-r.fau
 const delta=raw!==null&&Math.abs(raw)<1e-12?0:raw
 const values=[r.eye,r.hot,r.joint,delta===null?null:gaussian(delta,w)]
 const status=values.map((v,i)=>v===null?'미측정':(i===0?v>=limits[i]:v<=limits[i])?'충족':'이탈')
 const verdict=status.includes('이탈')?'조건 이탈':status.includes('미측정')?'판단 보류':'검증 후보'
 return {values,status,verdict,delta}
}
export function summary(results:ReturnType<typeof review>[]){
 const ok=results.flatMap((r,i)=>r.verdict==='검증 후보'?[labels[i]]:[])
 return ok.length===2?'두 후보 모두 후속 검증 가능':ok.length?ok[0]+' 우선 검증':
 results.some(r=>r.verdict==='판단 보류')?'기록 보완 후 재검토':'두 후보 모두 조건 재설계'
}
export function valueText(n:number|null,i:number){
 return n===null?'—':n.toFixed([0,0,1,3][i])+' '+units[i]
}
