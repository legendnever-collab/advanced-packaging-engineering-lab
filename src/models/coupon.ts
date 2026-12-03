// One rectangular coupon. Canonical addresses are always the assembled die view.
export const header = 'coupon,rows,cols,id,row,col,flip,datum,condition,kind,value,unit,U,k'
export const kinds = ['height','gap','electrical','section'] as const
export type Kind = typeof kinds[number]
export type Reading = {
  raw: string, datum: string, condition: string, value: string,
  um?: number, U?: number, k?: number
}
export type Site = {id:string, readings:Partial<Record<Kind,Reading>>, issues:string[]}
export type Grid = {coupon:string, rows:number, cols:number, sites:Site[]}
export const labels = {height:'접합 전 높이',gap:'열간 상대 Gap',electrical:'도통',section:'단면'}
const address = (r:number,c:number)=>String.fromCharCode(64+r)+c
const tag = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,47}$/
const decimal = (v:string)=>/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[Ee][+-]?\d+)?$/.test(v) ? Number(v) : NaN
const index = (v:string,max:number)=>/^[1-9]\d*$/.test(v) && +v<=max ? +v : 0

// Deliberately restricted CSV dialect. Identifiers never contain commas or newlines.
function fields(line:string, n:number) {
  return line.split(',').map(token=>{
    const t=token.trim()
    if(/^"[^"]*"$/.test(t)) return t.slice(1,-1).trim()
    if(t.includes('"')) throw Error(n+'행 · 따옴표 또는 필드 안의 쉼표를 확인하세요.')
    return t
  })
}
export function readCoupon(csv:string):Grid {
  const lines=csv.replace(/^\uFEFF/,'').split(/\r\n?|\n/)
  if(fields(lines[0],1).join(',')!==header) throw Error('1행 · 예시 CSV와 열 이름 및 순서를 맞춰 주세요.')
  let grid:Grid|undefined
  const axes=new Map<string,string>()
  for(let i=1;i<lines.length;i++){
    if(!lines[i].trim()) continue
    const cells=fields(lines[i],i+1)
    const fail=(why:string):never=>{throw Error((i+1)+'행 · '+why)}
    if(cells.length!==14) fail('14개 열이 필요합니다. 빈 칸에도 쉼표를 유지하세요.')
    const [coupon,nr,nc,id,r,c,flip,datum,condition,type,value,unit,u,k]=cells
    const rows=index(nr,26), cols=index(nc,40), row=index(r,rows), col=index(c,cols)
    if(!tag.test(coupon)||!rows||!cols||!row||!col) fail('Coupon ID 또는 격자 범위 오류입니다. 행과 열은 1부터 시작합니다.')
    if(!grid) grid={coupon,rows,cols,sites:Array.from({length:rows*cols},(_,p)=>({
      id:address(Math.floor(p/cols)+1,p%cols+1),readings:{},issues:[]
    }))}
    if(grid.coupon!==coupon||grid.rows!==rows||grid.cols!==cols) fail('서로 다른 Coupon 또는 격자 크기가 섞였습니다.')
    if(!['none','LR','UD'].includes(flip)) fail('flip은 none, LR, UD 중 하나여야 합니다.')
    const y=flip==='UD'?rows+1-row:row, x=flip==='LR'?cols+1-col:col
    const site=grid.sites[(y-1)*cols+x-1]
    if(site.id!==id) fail('좌표 불일치입니다. Flip 적용 후 '+site.id+'가 됩니다.')
    const kind=type as Kind
    if(!kinds.includes(kind)) fail('지원하지 않는 kind입니다.')
    if(axes.has(kind)&&axes.get(kind)!==flip) fail('같은 검사 내 Flip 방향이 다릅니다.')
    axes.set(kind,flip)
    if(site.readings[kind]) fail(id+'의 '+labels[kind]+' 중복입니다.')
    const reading:Reading={raw:address(row,col)+' · '+flip,datum,condition,value}
    site.readings[kind]=reading
    if(!tag.test(datum)||!tag.test(condition)) site.issues.push(labels[kind]+' 기준면 또는 조건 ID 오류')
    if(kind==='height'||kind==='gap'){
      const scale=unit==='nm'?0.001:['um','µm','μm'].includes(unit)?1:0
      if(!scale) fail('길이 단위는 nm 또는 um을 사용하세요.')
      const v=decimal(value)*scale, U=decimal(u)*scale, factor=decimal(k)
      if(!Number.isFinite(v)||(kind==='height'&&v<0)) site.issues.push(labels[kind]+' 값 누락 또는 오류')
      else reading.um=v
      if(!(U>0&&factor>0&&Number.isFinite(factor)&&Number.isFinite(v+U)&&Number.isFinite(v-U)&&v+U>v&&v-U<v))
        site.issues.push(labels[kind]+'의 U·k 또는 수치 범위 확인')
      else {reading.U=U;reading.k=factor}
    } else {
      if(unit||u||k) fail('도통과 단면의 unit, U, k는 비워 주세요.')
      const values=kind==='electrical'?['stable','intermittent','open']:['continuous','gap','nonwet']
      if(!values.includes(value)) site.issues.push(labels[kind]+' 관찰 누락 또는 코드 오류')
    }
  }
  if(!grid) throw Error('데이터 행이 없습니다.')
  for(const site of grid.sites){
    const all=kinds.map(key=>site.readings[key])
    kinds.forEach(key=>{if(!site.readings[key])site.issues.push(labels[key]+' 누락')})
    for(const field of ['datum','condition'] as const)
      if(new Set(all.map(a=>a?.[field]).filter(Boolean)).size>1)
        site.issues.push(field==='datum'?'기준면 불일치':'시험 조건 불일치')
  }
  return grid
}

export function contrast(site:Site,control:Site){
  const reasons=[...site.issues.map(x=>site.id+' '+x)]
  if(site===control) reasons.push('다른 위치를 대조점으로 선택하세요.')
  else reasons.push(...control.issues.map(x=>control.id+' '+x))
  if(reasons.length) return {reasons}
  const a=site.readings,b=control.readings
  if(a.height!.datum!==b.height!.datum) reasons.push('두 지점의 기준면이 다릅니다.')
  if(a.height!.condition!==b.height!.condition) reasons.push('두 지점의 시험 조건이 다릅니다.')
  if(b.electrical!.value!=='stable'||b.section!.value!=='continuous') reasons.push('도통이 안정적이고 단면이 연속인 대조점을 선택하세요.')
  for(const key of ['height','gap'] as const)
    if(a[key]!.k!==b[key]!.k) reasons.push(labels[key]+'의 포함인자 k 불일치')
  if(reasons.length) return {reasons}
  function order(key:'height'|'gap'){
    const p=a[key]!, q=b[key]!
    // Treat sub-roundoff separations as contact after decimal unit conversion.
    const tol=8*Number.EPSILON*Math.max(Math.abs(p.um!),Math.abs(q.um!),p.U!,q.U!)
    if(q.um!-q.U!-(p.um!+p.U!)>tol) return '낮음'
    if(p.um!-p.U!-(q.um!+q.U!)>tol) return '높음'
    return '구간 겹침'
  }
  return {reasons,height:order('height'),gap:order('gap')}
}
