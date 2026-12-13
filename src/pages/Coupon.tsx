import {useRef,useState} from 'react'
import {contrast, kinds, labels, readCoupon, type Grid, type Reading, type Site} from '../models/coupon'
import example from '../../content/book/coupon-example.csv?raw'
import {guide,observations} from '../../content/book/coupon'
import './coupon.css'

function Measurement({item}:{item?:Reading}){
  if(!item) return <td>누락</td>
  const {um,U,k,value}=item
  return <td>{um===undefined?(Object.hasOwn(observations,value)?observations[value]:value||'미입력'):
    <>{um} ± {U??'?'} µm <small>k = {k??'?'}</small></>}
    <small>원본 {item.raw}</small><small>{item.datum||'기준면 없음'} / {item.condition||'조건 없음'}</small></td>
}

function ReadingGuide({site,control}:{site:Site,control:Site}){
  const {reasons,height,gap}=contrast(site,control)
  const a=site.readings
  if(reasons.length) return <div className="cp-note pending"><h3>미판정</h3>
    <p>{reasons.join(' · ')}</p><p>누락된 기록과 측정 조건을 먼저 확인하세요. 빈 측정값을 0으로 채우면 위치 간 차이가 생긴 것처럼 보입니다.</p></div>
  const stable=a.electrical!.value==='stable'
  const advice=stable?
    '선택점에서 도통은 안정적입니다. 같은 형상 차이가 Open 위치에도 있는지 확인하세요. 정상 도통점에도 큰 Gap이 보이면 Gap 하나로 Open을 설명하기 어렵습니다.':
    height==='낮음'&&gap==='높음'?
    '접합 전 높이가 낮고 가열 중 간격도 더 벌어졌습니다. 접촉 부족 가설부터 검토하세요. Finish와 가열 이력을 고정하고 지지 조건만 바꿔 같은 위치의 저항 변화를 재현해 보세요.':
    a.section!.value==='nonwet'?
    '단면에 미젖음이 기록됐습니다. 같은 하중과 온도에서 보관 이력이나 세정 조건 하나만 바꾸고 파단 위치와 저항을 대조하세요.':
    '형상만으로 원인을 좁히기 어렵습니다. Probe를 다시 접촉한 뒤 저항을 재측정하고, 직교 단면으로 국부 틈과 미젖음 여부를 확인하세요.'
  return <div className="cp-note"><h3>대조점 대비 높이 {height} · Gap {gap}</h3>
    <p>{advice}</p><small>Research Hypothesis · 구간이 겹치면 차이의 방향은 미판정입니다. 구간 분리만으로 원인을 확정하거나 출하를 판정할 수 없습니다.</small></div>
}

function Board({grid,demo}:{grid:Grid,demo:boolean}){
  const {sites,cols,rows,coupon}=grid
  const [selected,pick]=useState(demo?2:Math.max(0,sites.findIndex(s=>s.readings.electrical?.value==='intermittent'||s.readings.electrical?.value==='open')))
  const [ref,change]=useState(demo?4:-1)
  const site=sites[selected],control=sites[ref]
  return <section className="cp-board">
    <div className="cp-head"><span className="book-overline">{demo?'EDUCATIONAL EXAMPLE · 가상 데이터':'LOCAL CSV · 사용자 파일'}</span>
    <h2>{coupon} <small>{rows} × {cols}　기록 확인 필요 {sites.filter(s=>s.issues.length).length}곳</small></h2></div>
    <div className="cp-grid">
      <div>
        <h3>Die 기준 위치 선택</h3><p>왼쪽 위 A1 · 오른쪽 +열 · 아래 +행</p>
        <div className="cp-scroll"><div className="cp-map" style={{gridTemplateColumns:'repeat('+cols+',minmax(76px,1fr))'}}>
          {sites.map((s,i)=><button key={s.id} aria-pressed={selected===i} onClick={()=>pick(i)}
            className={s.issues.length?'incomplete':s.readings.electrical?.value!=='stable'?'event':''}>
            <strong>{s.id}{ref===i?' · 대조':''}</strong>
            <span>{s.issues.length?'미판정':observations[s.readings.electrical!.value]}</span>
          </button>)}
        </div></div>
        <label>대조점 <select value={ref} onChange={e=>change(+e.target.value)}><option value={-1}>직접 선택</option>{sites.map((s,i)=><option key={s.id} value={i}>{s.id} · {s.issues.length?'미판정':observations[s.readings.electrical!.value]}</option>)}</select></label>
        <p>도통이 안정적이고 단면이 연속인 위치를 대조점으로 고르세요.</p>{demo&&<p>선택점을 A3에 둔 채 대조점을 B2에서 A1으로 바꿔 보세요. 어느 측정값의 해석이 달라질까요?</p>}
      </div>
      <div>
        <table><thead><tr><th>관찰 항목</th><th>선택 {site.id}</th><th>대조 {control?.id??"—"}</th></tr></thead><tbody>
          {kinds.map(kind=><tr key={kind}><th scope="row">{labels[kind]}</th><Measurement item={site.readings[kind]}/>{control?<Measurement item={control.readings[kind]}/>:<td>—</td>}</tr>)}
        </tbody></table>
        <div aria-live="polite">{control?<ReadingGuide site={site} control={control}/>:<div className="cp-note pending"><h3>미판정 · 대조점 선택 필요</h3><p>{site.issues.join(' · ')||'측정 조건과 위치를 확인하고 비교할 지점을 직접 선택하세요.'}</p></div>}</div>
      </div>
    </div>
  </section>
}

export function Coupon(){
  const [data,set]=useState<{grid:Grid,demo:boolean,version:number}|null>(null)
  const [error,warn]=useState('')
  const file=useRef<HTMLInputElement>(null),version=useRef(0)
  function clear(){
    ++version.current
    set(null);warn('')
    if(file.current) file.current.value=''
  }
  async function load(f?:File){
    clear()
    const request=version.current
    try {
      if(f&&f.size>2*1024*1024) throw Error('2 MiB 이하의 CSV를 선택하세요.')
      const csv=f?new TextDecoder('utf-8',{fatal:true}).decode(await f.arrayBuffer()):example
      if(request!==version.current) return
      set({grid:readCoupon(csv),demo:!f,version:request})
    } catch(e){
      if(request===version.current) warn(e instanceof TypeError?'UTF-8 CSV로 다시 저장하세요.':e instanceof Error?e.message:'파일을 읽을 수 없습니다.')
    }
  }
  return <main className="coupon">
    <header><a className="book-overline" href="#chapter/6">← 06　접합과 검사</a>
    <h1>Coupon 측정값 대조</h1>
    <p>Open이 생긴 자리에서 접합 전 높이와 열간 Gap은 어떻게 달랐을까요? 같은 위치의 도통과 단면을 대조해 다음 검사를 정합니다.</p></header>
    <div className="cp-tools">
      <button onClick={()=>load()}>가상 예시 열기</button>
      <button onClick={()=>file.current?.click()}>로컬 CSV 열기</button>
      <input type="file" ref={file} accept=".csv,text/csv" hidden aria-label="비식별 Coupon CSV" onChange={e=>{const f=e.target.files?.[0];if(f)load(f)}}/>
      <a download="APEL_Coupon_Example.csv" href={'data:text/csv;charset=utf-8,'+encodeURIComponent('\uFEFF'+example)}>예시 CSV 저장 ↓</a>
      {(data||error)&&<button onClick={clear}>비우기</button>}
    </div>
    <p className="cp-privacy">승인된 비식별 파일만 사용하세요. 이 화면에서만 처리하며 다른 화면으로 이동하거나 새로고침하면 입력값을 지웁니다.</p>
    {error&&<p role="alert">{error}</p>}
    {data?<Board key={data.version} grid={data.grid} demo={data.demo}/>:<section className="cp-intro">
      <h2>먼저 A3와 B2를 비교해 보세요</h2>
      <p>가상 예시의 높이 측정기는 뒤집기 전 Die를 봅니다. 원본 A1을 좌우로 반전하면 조립 후 A3가 됩니다. 좌표를 맞추지 않으면 다른 접점의 높이로 Open을 설명하게 됩니다.</p>
      <p>예시를 연 뒤 A1도 눌러 보세요. 열간 Gap이 커진 두 곳 중 한 곳만 도통이 흔들립니다. C1은 단면 기록이 빠져 있습니다.</p>
    </section>}
    <details><summary>CSV 작성 방법 · UTF-8, 최대 2 MiB</summary>
      {guide.map(([title,body])=><p key={title}><b>{title}</b><br/>{body}</p>)}</details>
    <details><summary>측정 구간을 읽는 방법과 한계</summary>
      <p>길이를 µm로 통일하고 각 값의 구간 [y − U, y + U]를 비교합니다. 예시 A3의 높이는 17.7–18.3 µm이고 B2는 19.7–20.3 µm입니다. A3의 상한이 B2의 하한보다 작아 ‘낮음’으로 표시합니다. 경계가 닿으면 겹침으로 처리합니다.</p>
      <p>동일한 k만으로 포함확률이 같다고 보장할 수 없습니다. 이 비교는 교육용 검토 규칙입니다. 차이의 합성불확도, 측정 간 공분산, 통계적 유의성은 계산하지 않습니다. 한 Chain에 여러 접점이 직렬로 연결되면 하나의 Open을 특정 접점에 할당하지 마세요.</p>
      <p>Educational Example · 예시 수치는 가상 Glass Interposer의 독립 Chain을 가정했습니다. 양산 기준값으로 사용할 수 없습니다.</p>
      <a href="https://physics.nist.gov/cuu/Uncertainty/coverage.html" target="_blank" rel="noreferrer">NIST · 확장불확도와 포함인자 ↗</a>　<a href="https://physics.nist.gov/cuu/Uncertainty/combination.html" target="_blank" rel="noreferrer">NIST · 불확도 전파와 공분산 ↗</a></details>
    <a className="cm-links" href="#compare/bonding">장비 비교 실습 · 회전 전후의 Gap 확인 →</a>
    <a className="cp-link" href="#chapter/7">7장 · 재료와 신뢰성 시험 설계 →</a>
  </main>
}
