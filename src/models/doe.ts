// Educational data, not a fitted process model. Cell order A-B-, A+B-, A-B+, A+B+.
export type Metric='opens'|'gap'|'section'
export type LogState='complete'|'missing'|'recovered'
export type Run={id:string,lot:number,cell:number,order:number,rep:number,gap:number,opens:number|null,section:number,status:string}
export const codes=['A− B−','A+ B−','A− B+','A+ B+']
export const targets=[[6,1,8,7],[6,1,8,3],[6,1,3,8]]
export const units={opens:'회',gap:'µm',section:'%'}
export const names={opens:'간헐 Open',gap:'열간 상대 Gap',section:'미젖음 징후 비율'}
export function design(seed:number,scenario:number,status:LogState):Run[]{
  if(!Number.isInteger(seed)||seed<1||seed>999999||!Number.isInteger(scenario)||!targets[scenario])throw RangeError('invalid design')
  let state=seed
  function shuffle<T>(items:T[]){
    for(let i=items.length-1;i>0;i--){
      state=state*16807%2147483647
      const j=Math.floor(state/2147483647*(i+1))
      ;[items[i],items[j]]=[items[j],items[i]]
    }
    return items
  }
  const runs:Run[]=[]
  for(let lot=1;lot<=3;lot++){
    const assigned=shuffle([0,1,2,3,4,5,6,7]).map((k,i)=>{
      const cell=k%4,rep=Math.floor(k/4)+1,slot=2*(lot-1)+rep-1
      // Each set of six deviations sums to zero. Rerandomizing never fabricates new evidence.
      const deviations=[[-1,0,-1,1,0,1],[-1,0,0,0,1,0],[-1,-1,0,0,1,1],[-1,0,0,1,0,0]]
      const affected=cell===3&&lot===2&&rep===2
      const gap=([22,6,23,7][cell]+[-2,0,-1,1,0,2][slot])/10
      const opens=affected&&status==='missing'?null:targets[scenario][cell]+deviations[cell][slot]
      const section=Number([[2],[],[0,2,3,5],[1,2,4,5]][cell].includes(slot))*100
      return {id:'L'+lot+'-C0'+(i+1),lot,cell,rep,gap,opens,section,status:affected?status:'complete'}
    })
    for(const row of shuffle(assigned))runs.push({...row,order:runs.length+1})
  }
  return runs
}
export function effects(y:number[]){
  if(y.length!==4||!y.every(Number.isFinite))throw RangeError('four finite cell means required')
  const [m00,m10,m01,m11]=y
  const low=m10-m00,high=m11-m01
  return {low,high,A:(low+high)/2,B:((m01-m00)+(m11-m10))/2,AB:(high-low)/2,difference:high-low}
}
export function analyze(runs:Run[],metric:Metric){
  const cells=codes.map((code,i)=>{
    const xs=runs.filter(r=>r.cell===i).map(r=>r[metric]).filter((x):x is number=>x!==null)
    return {code,n:xs.length,mean:xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:null}
  })
  const lots=new Set(runs.map(r=>r.lot))
  const balanced=lots.size>0&&new Set(runs.map(r=>r.id)).size===runs.length&&
    [...lots].every(l=>cells.every((_,i)=>runs.filter(r=>r.lot===l&&r.cell===i&&r[metric]!==null).length===2))
  return {cells,fx:balanced?effects(cells.map(c=>c.mean!)):null}
}
export function fmt(n:number|null,sign=false){
  if(n===null)return '—'
  return (sign&&n>0.000001?'+':'')+(Math.abs(n)<0.000001?0:n).toFixed(2)
}
export function csv(runs:Run[],seed:number,scenario:number){
  return ['source,seed,scenario,run,coupon,lot,A_support,B_exposure,rep,gap_um,open_count,section_sign,log_status',
    ...runs.map(r=>['EDUCATIONAL',seed,scenario+1,r.order,r.id,r.lot,r.cell%2,Math.floor(r.cell/2),r.rep,r.gap,r.opens??'',r.section/100,r.status].join(','))].join('\r\n')
}
