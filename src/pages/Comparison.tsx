import {useRef,useState,useSyncExternalStore} from 'react'
import {example,exercises,guidance,references} from '../../content/book/comparison'
import {equipment} from '../../content/book/equipment'
import {Maps} from '../../illustrations/comparison/Maps'
import {assess,exportMaps,formatLength,readMaps,rotated,runs,sites,type Dataset,type View} from '../models/comparison'
import {machines,type Machine} from '../models/equipment'
import sections from '../../illustrations/metrology/manifest.json'
import './comparison.css'

const drawings=import.meta.glob('../../illustrations/metrology/MT*.svg',{eager:true,query:'?inline',import:'default'}) as Record<string,string>
function MeasurementSections({kind}:{kind:Machine}){
  const plates=sections.filter(item=>item.process===kind)
  const [index,show]=useState(0)
  const item=plates[index]
  return <section className="cm-section">
    <h2>단면에서 측정 기준 잡기</h2>
    <div className="cm-switch" role="group" aria-label="단면 선택">{plates.map((plate,i)=>
      <button key={plate.id} aria-pressed={index===i} onClick={()=>show(i)}>{plate.title}</button>)}</div>
    <figure>
      <img src={drawings['../../illustrations/metrology/'+item.file]} alt={item.title+' · '+item.datum}/>
      <figcaption><b>{item.id} · Rev 1　비축척</b><p>{item.caption}</p>
        <a href={item.reference} target="_blank" rel="noreferrer">관련 원리와 공정 자료 ↗</a>
      </figcaption>
    </figure>
  </section>
}

const narrow=window.matchMedia('(max-width:540px)')
function onResize(listener:()=>void){
  narrow.addEventListener('change',listener)
  return ()=>narrow.removeEventListener('change',listener)
}
const views:Record<View,string>={zero:'0° 기준',tool:'180° 장비 기준',sample:'180° 시편 기준'}
const viewKeys=Object.keys(views) as View[]
const fileUrl=(mime:string,body:string)=>'data:text/'+mime+';charset=utf-8,'+encodeURIComponent('\uFEFF'+body)

export function Comparison({kind}:{kind:Machine}){
  const compact=useSyncExternalStore(onResize,()=>narrow.matches)
  const task=exercises[kind]
  const lesson=equipment[kind]
  const [data,setData]=useState(()=>example(kind))
  const [origin,setOrigin]=useState('가상 예시')
  const [view,setView]=useState<View>('zero')
  const [selected,select]=useState(2)
  const [choice,choose]=useState('')
  const [error,warn]=useState('')
  const [zoom,magnify]=useState(false)
  const sequence=useRef(0)
  const {comparison,values,limit,error:invalid}=assess(data)
  const links=[...references,...lesson.sources.map(([name,,url])=>[name,url])]
  const datums=sections.filter(item=>item.process===kind).map(item=>item.id+' · '+item.caption+' '+item.reference)
  const tests=[task.tool,task.sample,guidance.ambiguous[1],guidance.mixed[1]]
  function replace(next:Dataset,source:string){
    sequence.current++
    setData(next)
    setOrigin(source)
    choose('')
    warn('')
  }
  async function load(file:File){
    const request=++sequence.current
    try{
      if(file.size>65536) throw Error('64 KiB 이하의 CSV를 선택하세요.')
      const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer())
      if(request!==sequence.current) return
      replace(readMaps(text,kind),'로컬 CSV')
      setView('zero')
    }catch(e){
      if(request===sequence.current) warn(e instanceof TypeError?'UTF-8로 저장하세요.':(e as Error).message)
    }
  }
  const results=comparison?(['A','B'] as const).map(name=>{
    const {tool,sample,result}=comparison[name]
    const [title,reason]=guidance[result]
    const next=result==='tool'||result==='sample'?task[result]:reason
    return {name,title,reason,next,tool:formatLength(tool),sample:formatLength(sample)}
  }):[]
  const report=comparison?[
    'APEL · '+lesson.name+' · '+task.metric+' (µm) · '+origin,
    data.mask+' / '+data.material+' / '+data.datum+' / U = '+data.uncertainty+' µm, k = 2',
    '비교 설계 가정 · '+task.fixed,
    '시편 '+sites[selected]+' / 0° Stage '+sites[selected]+' / 180° Stage '+sites[rotated(selected)],
    '최대 절대차 ≤ 2U ('+formatLength(limit)+' µm)일 때 해당 좌표계와 양립. Research Hypothesis.',
    ...results.map(r=>[r.name+' · '+r.title,'장비 '+r.tool+' µm / 시편 '+r.sample+' µm',r.reason,r.next===r.reason?'':r.next].filter(Boolean).join('\n')),
    '선택한 확인 시험 · '+(choice||'미선택'),task.disprove,lesson.request,
    '이 결과는 원인 확정이나 공급사 순위에 사용할 수 없습니다.',
    ...datums,...links.map(pair=>pair.join(' ')),exportMaps(kind,data)
  ].join('\n\n'):''
  return <main className="comparison">
    <nav className="machine-nav" aria-label="시편 비교 공정">{machines.map(m=>
      <a key={m} href={'#compare/'+m} aria-current={m===kind?'page':undefined}>{equipment[m].name}</a>)}</nav>
    <header><span className="book-overline">장비 비교 실습　/　{lesson.name}</span>
      <h1>시편을 돌리면 편차도 따라갈까요?</h1>
      <p>{task.intro}</p>
    </header>
    <section className="cm-grid">
      <div className="cm-plate">
        <div className="cm-switch" role="group" aria-label="비교 기준">{viewKeys.map(key=>
          <button key={key} aria-pressed={view===key} onClick={()=>setView(key)}>{views[key]}</button>)}</div>
        {values?<div className={zoom?'cm-zoom':'cm-frame'}><Maps asset={task.asset} title={task.english}
          view={view} compact={compact&&!zoom} selected={selected} values={values} onSelect={select}/></div>:<p role="alert">{invalid}</p>}
        <div className="cm-caption"><span>{task.asset} · Rev 1　{origin} · µm</span><button onClick={()=>magnify(!zoom)} aria-pressed={zoom}>{zoom?'기본 배율':'도면 확대'}</button></div>
      </div>
      <div className="cm-guide">
        <h2>{task.metric}</h2>
        <p>두 장비에 같은 Mask와 소재로 만든 시편을 각각 두 장씩 투입합니다. 한 장은 0°, 한 장은 180°로 장착합니다. 주황색 삼각형은 시편 원점입니다.</p>
        <p>{view==='zero'?'지도에서 한 지점을 선택하세요. 180° 장비 기준으로 바꾸면 테두리가 같은 설계 위치를 따라 이동합니다.':view==='tool'?'표의 주소는 Stage 기준입니다. 시편과 함께 돌아간 편차를 확인하려면 180° 시편 기준으로 전환하세요.':'돌려 놓은 시편을 계산으로 원래 방향에 맞췄습니다. 0° 기준과 같은 칸을 비교하세요.'}</p>
        <h3>선택한 시편 위치　{sites[selected]}</h3>
        <table><thead><tr><th>Stage</th><th>장비 A</th><th>장비 B</th></tr></thead>
          <tbody>{[0,180].map(angle=>{
            const i=angle===0?selected:rotated(selected)
            return <tr key={angle}><th>{angle}° · {sites[i]}</th>
              <td>{data.grid[angle===0?'A0':'A180'][i]||'—'}</td><td>{data.grid[angle===0?'B0':'B180'][i]||'—'}</td></tr>
          })}</tbody>
        </table>
      </div>
    </section>
    <details className="cm-edit"><summary>측정값 편집 · CSV 열기</summary>
      <p>아래 표에는 장비 좌표 기준의 원자료를 입력합니다. 측정값을 수정하면 지도와 판독 결과가 함께 바뀝니다. 공정 이동과 새로고침 시 입력이 지워집니다.</p>
      <p>{task.fixed}</p>
      <div className="cm-files">
        <label>공통 U (µm) <input aria-label="공통 U" value={data.uncertainty} inputMode="decimal" maxLength={9}
          onChange={e=>replace({...data,uncertainty:e.target.value},'직접 편집')}/></label>
        <label>로컬 CSV <input type="file" accept=".csv,text/csv" onChange={e=>{
          const file=e.target.files?.[0]
          e.target.value=''
          if(file) void load(file)
        }}/></label>
        <button onClick={()=>{replace(example(kind),'가상 예시');setView('zero');select(2)}}>예시 복원</button>
      </div>
      {error&&<p role="alert">가져오기 실패 · {error} 현재 표를 유지했습니다.</p>}
      {invalid&&<p role="alert">{invalid}</p>}
      <table><thead><tr><th>Stage</th>{runs.map(run=><th key={run}>{run}°</th>)}</tr></thead>
      <tbody>{sites.map((id,i)=><tr key={id}><th>{id}</th>{runs.map(run=>
        <td key={run}><input aria-label={run+' '+id} value={data.grid[run][i]} inputMode="decimal" maxLength={9}
          onChange={e=>{
            const row=[...data.grid[run]]
            row[i]=e.target.value
            replace({...data,grid:{...data.grid,[run]:row}},'직접 편집')
          }}/></td>)}</tr>)}</tbody></table>
      <p>UTF-8, 64 KiB 이하, 단위 um, 공통 U와 k = 2. 예시의 열 이름과 순서를 유지하고 장비별·방향별 9점씩 총 36행을 채우세요. Mask, 소재, 기준면은 같은 ID를 씁니다. 부호 없는 값만 입력하며 빈 곳은 재측정하세요. 파일은 이 화면에서만 처리합니다.</p>
      <a download={'APEL_'+kind+'_template.csv'} href={fileUrl('csv',exportMaps(kind,example(kind)))}>현재 공정의 예시 CSV 받기 ↓</a>
    </details>
    <article>
      <h2>어떤 좌표에서 아홉 지점이 모두 일치하나요?</h2>
      <p>{task.fixed}</p>
      {comparison&&<><p>각 지점에서 두 방향의 차이를 절댓값으로 구하고 가장 큰 값을 읽습니다. 이 예에서는 모든 측정에 같은 확장불확도 U를 적용합니다. 최대 차이가 2U인 <b>{formatLength(limit)} µm</b> 이하면 아홉 쌍의 구간이 각각 겹치거나 맞닿습니다.</p>
      <div className="cm-results" aria-live="polite">{results.map(r=><section key={r.name}>
        <span>장비 {r.name} · 최대 절대차</span><h3>{r.title}</h3>
        <p>장비 기준 {r.tool} µm　시편 기준 {r.sample} µm</p>
        <p>{r.reason}</p>{r.next!==r.reason&&<p><b>확인 시험　</b>{r.next}</p>}
      </section>)}</div></>}
      <details><summary>판서 · 좌표 변환과 판독 한계</summary>
        <p>Stage 원점은 왼쪽 위입니다. 3 × 3 배열에서 행과 열을 1부터 세면 180° 회전은 R(r,c) = (4 − r, 4 − c)입니다. 장비 좌표에서는 |y₀(i) − y₁₈₀(i)|, 시편 좌표에서는 |y₀(i) − y₁₈₀(R(i))|를 비교합니다. 이때 i는 같은 설계 위치를 뜻합니다.</p>
        <p>공통 U는 각 값의 확장불확도이며 2U는 두 구간의 반폭을 더한 교육용 경계입니다. 측정 간 상관과 위치별 반복 산포를 반영한 유의성 검정은 별도로 설계해야 합니다. 한 점의 이상값이나 전체 Offset도 최댓값을 키웁니다.</p>
        <p>시편 회전과 공정 시간 순서가 겹치지 않도록 Lot을 블록으로 두고 각 블록 안에서 장비·방향 조합의 실행 순서를 무작위화합니다. 시편을 독립 반복 단위로 사용합니다. 한 장의 아홉 지점은 같은 공정 이력을 공유합니다.</p>
      </details>
      <MeasurementSections kind={kind}/>
      <h2>다음 시편에서 무엇을 바꿀까요?</h2>
      <p>{task.disprove}</p>
      <fieldset disabled={!comparison}><legend>시험 계획에 넣을 확인 시험</legend>
        {tests.map(t=><label key={t}><input type="radio" name="check" checked={choice===t} onChange={()=>choose(t)}/>{t}</label>)}
      </fieldset>
      <p><b>공급사에 요청할 자료　</b>{lesson.request}</p>
      <p className="cm-limit">Educational Example · 장비 A와 B는 가상 장비입니다. 비교 결과는 후속 시험을 정하기 위한 Research Hypothesis입니다. 제조사 성능은 같은 Test vehicle의 반복 결과로 평가하세요.</p>
      {report&&<div className="cm-download">
        <a download={'APEL_'+kind+'_maps.csv'} href={fileUrl('csv',exportMaps(kind,data))}>측정값 CSV 저장 ↓</a>
        <a download={'APEL_'+kind+'_plan.txt'} href={fileUrl('plain',report)}>판독과 시험 계획 TXT 저장 ↓</a>
      </div>}
      <details><summary>근거 자료와 적용 범위</summary>
        <p>NIST의 블록 설계와 확장불확도 정의를 사용했습니다. 회전 지도와 구간 비교 규칙, 예시 측정값은 APEL의 교육용 설계입니다.</p>
        {links.map(([name,url])=><p key={url}><a target="_blank" rel="noreferrer" href={url}>{name} ↗</a></p>)}
      </details>
      <nav className="cm-links"><a href={'#equipment/'+kind}>← {lesson.name} 장비 원리</a><a href="#coupon">도통·단면 대조</a><a href="#chapter/9">9장 DOE →</a></nav>
    </article>
  </main>
}
