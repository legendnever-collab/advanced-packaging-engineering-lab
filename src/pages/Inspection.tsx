import {Seminar,DeepLink} from './Seminar'
import {useRef,useState} from 'react'
import {initial,inspect,type Setting} from '../models/inspection'
import {title,subject,methods,legends,steps,sources,terms,lessons} from '../../content/book/inspection'
import {Frame} from '../../illustrations/inspection/Frames'
import './inspection.css'

function Choice({items,current,select,name}:{items:string[],current:number,select:(n:number)=>void,name:string}){
  return <div className="fa-choices" role="group" aria-label={name}>{items.map((v,i)=><button key={v} aria-pressed={i===current} onClick={()=>select(i)}>{v}</button>)}</div>
}
function Range({name,value,min,max,step=1,unit='',change}:{name:string,value:number,min:number,max:number,step?:number,unit?:string,change:(v:number)=>void}){
  return <label className="fa-range"><span>{name}<b>{value}{unit}</b></span>
    <input type="range" min={min} max={max} step={step} aria-label={name} value={value} onChange={e=>change(+e.target.value)}/></label>
}
const examples:Partial<Setting>[]=[{na:0.2},{tilt:-30},{shift:10,gate:60},{cut:'X',offset:0}]
export function Inspection(){
  const [s,set]=useState<Setting>(initial),[mode,choose]=useState(3),[zoom,magnify]=useState(false)
  const panel=useRef<HTMLElement>(null)
  const update=(part:Partial<Setting>)=>set(prev=>({...prev,...part}))
  const v=inspect(s),{rows}=v
  function show(i:number){
    choose(i);magnify(false)
    panel.current?.scrollIntoView({block:'start'})
  }
  const report=[
    'APEL M6 · Failure Analysis / Educational Example',
    '가상 시편 '+s.site+' · Die 쪽에서 본 국부 좌표 +x 우측, +y 하단',
    v.flaw?'가상 틈 중심 ('+v.x+', '+v.y+') µm, 반축 ('+v.rx+', '+v.ry+') µm':'가상 틈을 두지 않은 대조점',
    'λ 550 nm · NA '+s.na+' · Rayleigh '+v.res.toFixed(2)+' µm',
    'Tilt '+s.tilt+'° · 하부 Cu 상대 이동 '+v.dx.toFixed(1)+' µm',
    '목표 Echo '+v.target+' · Gate '+(s.gate-6)+'–'+(s.gate+6)+' (상대 시간)',
    s.cut+'–Z 절단 · '+(s.cut==='X'?'y':'x')+' = '+s.offset+' µm',
    ...rows.map((r,i)=>methods[i]+'　'+r),'시편 보존 및 다음 검사',
    ...steps.map(([a,b],i)=>(i+1)+'. '+a+'\n'+b),
    '실제 검토 시 작성할 항목　Lot / 시편 ID / 하중·온도 / 좌표 오차 / 장비 설정 / 원본 파일 / 검출 한계 / 잔여 시편',
    '도면은 가상 관찰이다. 미검출은 결함 부재를 증명하지 않는다. 출하 판정에 사용할 수 없다.'
  ].join('\n\n')
  return <main className="inspection">
    <div className="chapter-index"><a href="#contents">전체 목차</a><nav aria-label="장 바로가기">{[1,2,3,4,5,6,7,8,9,10].map(n=><a key={n} href={'#chapter/'+n} aria-current={n===8?'page':undefined}>{String(n).padStart(2,'0')}</a>)}</nav></div>
    <header className="fa-heading"><span className="book-overline">제 8 장　/　{subject}</span><h1>{title}</h1>
      <p>7장에서 가열할 때만 저항이 튄 A3를 중앙까지 연마했다. SEM 단면은 깨끗하다. 시편을 더 갈기 전에 이 절단면이 의심하던 위치를 실제로 지나갔는지부터 확인해 보자.</p>
    <DeepLink n={8}/></header>
    <section className="fa-panel" ref={panel} aria-label="동일 좌표 검사 비교">
      <div className="fa-top"><div><small>GLASS INTERPOSER　/　가상 시편</small><h2>{s.site} · {v.flaw?'간헐 Open 관찰점':'안정 도통 대조점'}</h2></div>
        <Choice name="검사 위치" items={['A3 의심점','B2 대조점']} current={v.flaw?0:1} select={i=>update({site:i?'B2':'A3'})}/></div>
      <Choice name="검사 방식" items={methods} current={mode} select={i=>{choose(i);magnify(false)}}/>
      <div className="fa-work">
        <figure><div className={zoom?'fa-zoom':''} tabIndex={zoom?0:undefined}><Frame s={s} mode={mode}/></div>
          <figcaption>{legends[mode]} <button onClick={()=>magnify(!zoom)} aria-pressed={zoom}>{zoom?'기본 배율':'도면 확대'}</button></figcaption>
        </figure>
        <div className="fa-controls">
          <h3>{['표면의 두 점 분해','깊이에 따른 투영 이동','시간창과 반사 신호','절단면과 틈의 교차'][mode]}</h3>
          {mode===0?<><Range name="대물렌즈 NA" min={0.2} max={0.9} step={0.05} value={s.na} change={na=>update({na})}/>
            <p>공기 중 λ = 550 nm에서 두 점 분해 간격은 약 <b>{v.res.toFixed(2)} µm</b>다. NA를 높여도 금속 뒤의 계면은 보이지 않는다.</p></>:
           mode===1?<><Range name="투영 각도" min={-30} max={30} unit="°" value={s.tilt} change={tilt=>update({tilt})}/>
            <p>접합면 기준으로 아래쪽 Cu가 <b>{v.dx.toFixed(1)} µm</b> 이동해 보인다. 양쪽으로 기울여 관심 영역과 겹치는 정도를 비교한다.</p></>:
           mode===2?<><Range name="전체 Echo 지연" min={0} max={12} value={s.shift} change={shift=>update({shift})}/>
            <Range name="Gate 중심" min={12} max={100} value={s.gate} change={gate=>update({gate})}/>
            <button className="fa-action" onClick={()=>update({gate:v.target})}>표면 Echo 기준으로 Gate 정렬</button>
            <p>표면 {v.surface} · 목표 {v.target} · Gate {s.gate-6}–{s.gate+6}. 교육용 상대 시간 눈금이다. 목표 피크 중심의 포함 여부로 표시를 바꾼다.</p></>:
           <><Choice name="절단 방향" items={['X–Z 단면','Y–Z 단면']} current={s.cut==='X'?0:1} select={i=>update({cut:i?'Y':'X'})}/>
            <Range name={s.cut==='X'?'절단 위치 y':'절단 위치 x'} min={-12} max={12} unit=" µm" value={s.offset} change={offset=>update({offset})}/>
            <button className="fa-action" onClick={()=>update({offset:v.across})}>{v.flaw?'가상 목표 중심 통과':'A3와 같은 좌표로 이동'}</button>
            <p>{v.flaw?'절단 방향에 따라 같은 틈의 관찰 폭이 달라진다.':'B2는 같은 좌표를 비교하는 무결함 가정의 대조점이다.'} 화면에서는 원상 복귀할 수 있지만 연마한 실물은 복원할 수 없다.</p></>}
          <output aria-live="polite">{rows[mode]}</output>
        </div>
      </div>
      <div className="fa-settings">
        {v.flaw?<><div><small>가상 틈의 중심 (x, y) · µm</small>
          <Choice name="틈의 위치" items={['(+6, −4)','(−5, +4)']} current={s.corner} select={corner=>update({corner})}/></div>
          <div><small>타원의 긴 축</small><Choice name="틈의 방향" items={['X 방향','Y 방향']} current={s.axis==='X'?0:1} select={i=>update({axis:i?'Y':'X'})}/></div></>:<p>B2에는 가상의 틈을 두지 않았다. A3와 같은 검사 설정을 적용한다.</p>}
        <button className="fa-reset" onClick={()=>{set(initial);choose(3);magnify(false)}}>처음 상태로</button>
      </div>
      <p className="fa-caption">가상 틈의 위치와 긴 축은 결함 형상을 결정합니다. 검사 방식이나 절단 방향만 바꾸면 같은 결함을 다른 조건에서 관찰할 수 있습니다.</p>
    </section>
    <details className="fa-spec"><summary>가상 시험편의 형상과 계산 가정</summary>
      <p>Educational Example · 위에서부터 Si Die, Cu Pillar, Solder, Cu Land, Glass 순이다. Underfill이 접합부를 둘러싼다. 각 접점 중심을 원점으로 잡고 Die에서 보아 오른쪽을 +x, 아래를 +y로 정했다. 위치 A3와 B2는 7장에서 가져왔고 타원형 틈은 이번 강의에서 추가한 가정이다. 일부 계면의 틈만으로 전체 도통이 끊겼다고 단정할 수 없다.</p>
      <p>가상 접합면 반경은 16 µm, 틈의 장·단반경은 5 µm와 2 µm다. 연마 오차를 포함한 절단 위치를 ±12 µm 범위에서 움직인다. 타원 중심을 지나는 평행한 절단면에서 수직으로 d만큼 벗어나면 관찰 폭은 2a√(1 − d²/b²)이다. a는 절단 방향의 반경, b는 그 직교 반경이다. |d| ≥ b이면 유한한 폭을 볼 수 없다.</p>
      <p>Engineering Estimation · FA01의 r ≈ 0.61λ/NA는 공기 중 파장 550 nm와 NA 0.2–0.9를 가정한 이상적 두 점 기준이다. FA02는 평행선 근사에서 깊이 차 24 µm, 하부 Cu 폭 14 µm, 각도 ±30°를 가정한다. 접합면으로 환산한 상대 이동은 Δx = 24 tan θ µm다. 양의 각도에서 Cu가 오른쪽으로 움직이게 했다. 실제 Cone beam의 확대와 산란은 생략했다. [1–3]</p>
      <p>FA03은 물 경로 변화로 모든 Echo가 함께 이동하는 상황이다. 표면·목표·배면 피크는 18·60·88 눈금에서 출발한다. 상대 시간창은 중심 ±6 눈금이다. 신호는 가상 포락선이며 C-scan은 목표 중심 포함 여부에 따른 개념도다. 위상, 실제 빔 폭, 산란, 결함 크기별 검출 확률을 계산하지 않는다. B2에서는 같은 상대 좌표의 기준 Echo를 사용한다. [4]</p>
    </details>
    <section className="fa-summary"><h2>현재 설정에서 남길 수 있는 관찰</h2>
      <dl>{rows.map((value,i)=><div key={i}><dt><button onClick={()=>show(i)}>{methods[i]} ↑</button></dt><dd>{value}</dd></div>)}</dl>
      <p>네 결과는 현재 가상 조건에서 함께 계산된다. 실제 검사에서는 좌표 정합 오차, 조사 방향, 최소 검출 대비를 기록하고 다른 방식의 증거와 대조한다.</p>
    </section>
    <article>{lessons.map(([heading,a,b,action,guide],i)=><section className="fa-lecture" key={heading}>
      <small>0{i+1}　/　{methods[i]}</small><h2>{heading}</h2><p>{a}</p><p>{b}</p>
      <aside><button onClick={()=>{set({...initial,...examples[i]});show(i)}}>{action} →</button><p>{guide}</p><small>선택하면 해당 가상 예시로 검사 설정이 바뀐다.</small></aside>
    </section>)}</article>
    <section className="fa-plan"><small>05　/　FAILURE ANALYSIS PLAN</small><h2>한 개뿐인 불량 시편을 어디까지 보존할까?</h2>
      <p>앞의 중앙 단면은 가상으로 되돌릴 수 있었다. 실물에서는 절단에 앞서 위치를 좁힌다. 특히 흡습이 의심되면 수침 검사 자체가 다음 분석에 영향을 줄 수 있다.</p>
      <ol>{steps.map(([name,body])=><li key={name}><h3>{name}</h3><p>{body}</p></li>)}</ol>
      <a className="fa-save" href={'data:text/plain;charset=utf-8,'+encodeURIComponent('\uFEFF'+report)} download={'APEL_M6_'+s.site+'_FA.txt'}>{s.site} 관찰과 검사 계획 저장 ↓</a>
    </section>
    <Seminar n={8} view={id=>{set({...initial,offset:id==='target'?-4:0});show(3)}}/>
  <details><summary>Technical Glossary · 검사 용어</summary>{terms.map(([a,b])=><p key={a}><b>{a}</b>　{b}</p>)}</details>
    <details className="fa-refs"><summary>강의 근거와 적용 한계 · {sources.length}건</summary>{sources.map(([a,b,url],i)=><p key={a}><a href={url} target="_blank" rel="noreferrer">[{i+1}] {a} ↗</a><br/>{b}</p>)}</details>
    <nav className="book-turn"><a href="#chapter/7">← 7장 · 재료와 신뢰성</a><a href="#chapter/9">다음 장 · 요인실험 →</a></nav>
  </main>
}
