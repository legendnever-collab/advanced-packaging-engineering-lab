import {useState} from 'react'
import {equipment} from '../../content/book/equipment'
import {EquipmentFrame} from '../../illustrations/equipment/Frames'
import {controls,machines,readings,type Machine} from '../models/equipment'
import './equipment.css'

export function Equipment({kind}:{kind:Machine}){
  const lesson=equipment[kind]
  const control=controls[kind]
  const [trial,setTrial]=useState<number>(control.trial)
  const [baseline,setBaseline]=useState(false)
  const [zoom,setZoom]=useState(false)
  const value=baseline?control.base:trial
  const left=readings(kind,control.base)
  const right=readings(kind,trial)
  const note=[
    'APEL · '+lesson.name,lesson.title,'교육용 비교 · '+control.label,
    'Educational Example · Engineering Estimation',lesson.glossary.join(' · '),'기준 '+control.base+control.unit+' / 변경 '+trial+control.unit,
    ...left.map((r,i)=>r.label+'　'+r.value.toFixed(r.digits)+' → '+right[i].value.toFixed(r.digits)+' '+r.unit),
    lesson.formula,lesson.conditions,...lesson.diagnosis,lesson.request,
    ...[...lesson.products,...lesson.sources].map(s=>s.join('\n'))
  ].join('\n\n')
  return <main className="machine">
    <nav className="machine-nav" aria-label="장비 강의">{machines.map(m=><a key={m} href={'#equipment/'+m} aria-current={kind===m?'page':undefined}>{equipment[m].name}</a>)}</nav>
    <header><span className="book-overline">공정 장비 심화　/　{lesson.name}</span><h1>{lesson.title}</h1><p>{lesson.intro}</p></header>
    <div className="machine-studio">
      <div className="machine-toolbar">
        <div role="group" aria-label="도면 조건">{['기준 조건','변경 조건'].map((s,i)=><button key={s} aria-pressed={baseline===(i===0)} onClick={()=>setBaseline(i===0)}>{s}</button>)}</div>
        <span>{lesson.asset} · Rev 1 · 비축척</span>
      </div>
      <figure><div className={zoom?'machine-zoom':''} tabIndex={zoom?0:undefined}><EquipmentFrame kind={kind} value={value} id={lesson.asset}/></div>
        <figcaption><span>{control.label}　{value} {control.unit}</span><button aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?'기본 배율':'도면 확대'}</button></figcaption></figure>
      <div className="machine-compare">
        <div className="machine-input"><label>{control.label}<b>{trial} {control.unit}</b><input type="range" min={control.min} max={control.max} step={control.step} value={trial} aria-label={control.label} aria-valuetext={trial+' '+control.unit} onChange={e=>{setTrial(Number(e.target.value));setBaseline(false)}}/></label>
        <div><small>{control.min} {control.unit}</small><button onClick={()=>{setTrial(control.trial);setBaseline(false)}}>초깃값</button><small>{control.max} {control.unit}</small></div></div>
        <table aria-label="두 조건의 계산 결과"><thead><tr><th>관찰량</th><th>기준 {control.base}{control.unit}</th><th>변경 {trial}{control.unit}</th></tr></thead>
        <tbody>{left.map((r,i)=><tr key={r.label}><th scope="row">{r.label}</th><td>{r.value.toFixed(r.digits)} {r.unit}</td><td>{right[i].value.toFixed(r.digits)} {r.unit}</td></tr>)}</tbody></table>
      </div>
      <div className="machine-equation"><small>Educational Example · Engineering Estimation</small><br/><strong>{lesson.formula}</strong><p>{lesson.conditions}</p></div>
    </div>
    <article><h2>장비에서 시편까지</h2><p>{lesson.flow}</p><p>{lesson.principle}</p>
    <p><b>{lesson.glossary[0]}</b>　{lesson.glossary[1]}</p>
    <h2>이 결과가 보이면 어디를 다시 측정할까요?</h2>
    <dl>{['관찰','경쟁 가설','확인 시험'].map((s,i)=><div key={s}><dt>{s}{i===1&&<small>Research Hypothesis</small>}</dt><dd>{lesson.diagnosis[i]}</dd></div>)}</dl>
    <h2>제조사 공개 구성과 시편 평가</h2>
    <p>Published Data · 각 제품의 공개 자료에서 확인할 수 있는 구성입니다.</p><div className="machine-products">{lesson.products.map(([name,feature,url])=><div key={name}><a href={url} target="_blank" rel="noreferrer">{name} ↗</a><p>{feature}</p></div>)}</div>
    <p><b>비교 평가 요청　</b>{lesson.request}</p>
    <details><summary>원리와 계산 근거</summary>{lesson.sources.map(([s,n,u])=><p key={s}><a href={u} target="_blank" rel="noreferrer">{s} ↗</a><br/>{n}</p>)}<p>장비 그림은 기능을 설명하는 공통 모식도입니다. 수치 비교에는 가상 Coupon의 조건을 적용했습니다.</p></details>
    <div className="machine-actions"><a download={'APEL_'+kind+'_comparison.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent('\uFEFF'+note)}>현재 비교와 시험 계획 TXT 저장 ↓</a><a href={'#compare/'+kind}>장비 A·B 시편 비교 →</a><a href={'#chapter/'+lesson.chapter+'/deep'}>{lesson.chapter}장 심화 강의로 →</a></div>
    </article>
  </main>
}
