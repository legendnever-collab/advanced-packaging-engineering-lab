import {useRef,useState} from 'react'
import {seminars} from '../../content/book/seminars'
import {board,controls} from '../models/blackboard'
import './seminar.css'

export function DeepLink({n}:{n:number}){
 return <a className="bb-link" href={'#chapter/'+n+'/deep'} onClick={()=>document.getElementById('seminar')?.scrollIntoView()}>심화 강의　{seminars[n-1].heading} ↓</a>
}
export function Seminar({n,view}:{n:number,view:(target:string)=>void}){
 const lesson=seminars[n-1]
 const [label,min,max,step,start,unit]=controls[n-1]
 const [x,set]=useState<number>(start),[selected,pick]=useState(0),[visiting,visit]=useState(false)
 const back=useRef<HTMLButtonElement>(null)
 const [name,value,expression,meaning]=board(n,x)
 const [,observation,reason,action,caption,target]=lesson.readings[selected]
 const file=['APEL · 제 '+n+'장 심화 강의',lesson.heading,lesson.opening,lesson.derivation,
 'Educational Example / Engineering Estimation',lesson.assumptions,label+' '+x+' '+unit,expression,name+' '+value,meaning,
 lesson.experiment,...lesson.readings.flatMap(([k,o,r,a,c],j)=>[(j===selected?'▶ ':'')+k+' / '+c,o,r,a]),
 lesson.transfer,lesson.bridge,'근거와 적용 범위',...lesson.refs.map(r=>r.join('\n'))].join('\n\n')
 return <div id="seminar" role="region" aria-label={n+'장 심화 강의'} tabIndex={-1} className="bb">
  <div className="bb-head"><span>심화 강의　/　{String(n).padStart(2,'0')}</span><a href={'#chapter/'+n} onClick={()=>window.scrollTo(0,0)}>장 처음으로 ↑</a></div>
  <h2>{lesson.heading}</h2>
  <p>{lesson.opening}</p><p>{lesson.derivation}</p>
  <div className="bb-board">
   <div className="bb-control"><div className="bb-legend">계산해 보기　·　가상 예제</div>
    <label>{label}<strong>{x} {unit}</strong><input type="range" aria-label={label} aria-valuetext={x+' '+unit} min={min} max={max} step={step} value={x} onChange={e=>set(+e.target.value)}/></label>
    <div className="bb-ends"><span>{min} {unit}</span><button onClick={()=>set(start)}>초깃값</button><span>{max} {unit}</span></div>
   </div>
   <div className="bb-result" aria-live="polite"><span>{name}</span><output>{value}</output><div>{expression}</div></div>
   <div className="bb-note"><p>{meaning}</p><small>{lesson.assumptions}</small></div>
  </div>
  <p>{lesson.experiment}</p>
  <div className="bb-evidence">
   <h3>관찰이 달라지면 판단도 달라집니다</h3>
   <div className="bb-toggle" role="group" aria-label="판독 사례">{lesson.readings.map(([k],i)=><button key={k} aria-pressed={selected===i} onClick={()=>pick(i)}>{k}</button>)}</div>
   <div aria-live="polite" className="bb-reading">
    <p><b>관찰</b>{observation}</p><p><b>해석</b>{reason}</p><p><b>다음 검사</b>{action}</p>
   </div>
   <button className="bb-view" ref={back} onClick={()=>{visit(true);view(target)}}>{caption} 보기 ↑</button>
   {n>=8&&<small>사례의 기준 설정을 기존 실습에 적용합니다. 위 계산 예제와 독립적으로 동작합니다.</small>}
  </div>
  {visiting&&<button className="bb-return" onClick={()=>{visit(false);back.current?.focus({preventScroll:true});back.current?.scrollIntoView({block:'center'})}}>심화 강의로 돌아가기 ↓</button>}
  <h3>{n===10?'두 축에 공차를 배분하려면':'다른 문제에 적용해 보면'}</h3>
  <p>{lesson.transfer}</p><p className="bb-bridge">{lesson.bridge}</p>
  <div className="bb-cite"><b>근거와 적용 범위</b>{lesson.refs.map(([k,note,url])=><div key={k}><a href={url} target="_blank" rel="noreferrer">{k} ↗</a>　{note}</div>)}</div>
  <div className="bb-end"><a download={'APEL_Chapter_'+String(n).padStart(2,'0')+'.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent('\uFEFF'+file)}>현재 판서와 사례 TXT 저장 ↓</a>
  {n<10?<a href={'#chapter/'+(n+1)+'/deep'}>다음 심화 강의 · {n+1}장 →</a>:<button onClick={()=>document.querySelector('.dr-plan')?.scrollIntoView()}>설계 검토 기록으로 ↓</button>}</div>
 </div>
}
