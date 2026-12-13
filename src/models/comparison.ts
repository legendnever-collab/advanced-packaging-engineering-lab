import type {Machine} from './equipment'

export const sites = ['A1','A2','A3','B1','B2','B3','C1','C2','C3']
export const runs = ['A0','A180','B0','B180'] as const
export type Run = typeof runs[number]
export type View = 'zero' | 'tool' | 'sample'
export type Grid = Record<Run,string[]>
export type Dataset = {
  grid:Grid, uncertainty:string, mask:string, material:string, datum:string
}
export const rotated = (i:number) => 8-i
export const header = 'process,mask,material,datum,tool,angle,site,value,unit,U,k'

// Fixed-point length in 0.0001 µm units keeps touching interval endpoints exact.
function length(s:string) {
  if(!/^\d{1,4}(?:\.\d{1,4})?$/.test(s)) return null
  return Math.round(Number(s)*10000)
}
export function formatLength(value:number) {
  return (value/10000).toFixed(4).replace(/0+$/,'').replace(/\.$/,'')
}
export function assess(data:Dataset) {
  const u=length(data.uncertainty)
  if(!u) return {error:'U는 0보다 커야 합니다. µm 단위로 소수점 넷째 자리까지 입력하세요.'}
  const values={} as Record<Run,number[]>
  for(const run of runs){
    values[run]=[]
    for(const [i,id] of sites.entries()){
      const v=length(data.grid[run][i])
      if(v===null) return {error:run+'° · '+id+' 값을 확인하세요. 0 이상 10000 µm 미만, 소수점 넷째 자리까지 입력하세요.'}
      values[run].push(v)
    }
  }
  function compare(initial:number[],turned:number[]){
    const difference=(reverse:boolean)=>Math.max(...initial.map((x,i)=>Math.abs(x-turned[reverse?rotated(i):i])))
    const tool=difference(false),sample=difference(true)
    const sameTool=tool<=2*u!,sameSample=sample<=2*u!
    const result:"tool"|"sample"|"ambiguous"|"mixed"=sameTool && sameSample?'ambiguous':sameTool?'tool':sameSample?'sample':'mixed'
    return {tool,sample,result}
  }
  const comparison={A:compare(values.A0,values.A180),B:compare(values.B0,values.B180)}
  return {values,comparison,limit:2*u}
}

export function readMaps(source:string,kind:Machine): Dataset {
  const lines=source.replace(/^\uFEFF/,'').trim().split(/\r\n?|\n/)
  if(lines.shift()!==header) throw Error('예시 CSV의 열 이름과 순서를 확인하세요.')
  const grid:Grid={A0:[],A180:[],B0:[],B180:[]}
  let data:Dataset|undefined
  for(const [i,line] of lines.entries()){
    if(!line.trim()) continue
    const row=line.split(',').map(field=>field.trim())
    const [process,mask,material,datum,tool,angle,site,value,unit,uncertainty,k]=row
    const err=(message:string)=>new Error((i+2)+'행 · '+message)
    if(row.length!==11 || process!==kind || unit!=='um' || k!=='2')
      throw err('선택한 공정, 11개 열, 단위 um, k = 2를 확인하세요.')
    if(![mask,material,datum].every(s=>/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,39}$/.test(s)))
      throw err('Mask, 소재, 기준면에는 영숫자로 시작하는 짧은 ID가 필요합니다.')
    if(!data) data={grid,uncertainty,mask,material,datum}
    if(mask!==data.mask || material!==data.material || datum!==data.datum || length(uncertainty)!==length(data.uncertainty))
      throw err('Mask, 소재, 기준면과 U는 네 시편에서 동일해야 합니다.')
    const run=(tool+angle) as Run
    const pos=sites.indexOf(site)
    if(!['A','B'].includes(tool)||!['0','180'].includes(angle)||pos<0)
      throw err('장비 A/B, 방향 0/180, 위치 A1–C3을 확인하세요.')
    if(grid[run][pos]!==undefined) throw err('같은 장비·방향·위치가 중복되었습니다.')
    grid[run][pos]=value
  }
  if(!data || runs.some(run=>sites.some((_,i)=>grid[run][i]===undefined)))
    throw Error('장비별 0°와 180°의 아홉 지점이 모두 필요합니다. 누락값은 재측정하세요.')
  const check=assess(data)
  if(check.error) throw Error(check.error)
  return data
}

export function exportMaps(kind:Machine,data:Dataset){
  const {mask,material,datum,uncertainty,grid}=data
  return [header,...runs.flatMap(run=>sites.map((site,i)=>
    [kind,mask,material,datum,run[0],run.slice(1),site,grid[run][i],'um',uncertainty,2].join(',')
  ))].join('\r\n')
}
