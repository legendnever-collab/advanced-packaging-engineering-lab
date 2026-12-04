import {Seminar,DeepLink} from './Seminar'
import {useState,type ReactNode} from 'react'
import {design,analyze,fmt,units,names,codes,csv,type LogState,type Metric} from '../models/doe'
import {title,subject,cases,protocol,refs,glossary} from '../../content/book/doe'
import {Interaction,Layout,Package} from '../../illustrations/doe/Frames'
import './doe.css'

const metrics:Metric[]=['opens','gap','section']
const logs:LogState[]=['complete','missing','recovered']
const states=['원자료 완전','신호 결측','원본 재판독']
function Pick({name,labels,active,onPick}:{name:string,labels:string[],active:number,onPick:(n:number)=>void}){
 return <div className="doe-pick" role="group" aria-label={name}>{labels.map((label,i)=><button key={label} aria-pressed={active===i} onClick={()=>onPick(i)}>{label}</button>)}</div>
}
function Figure({children,caption}:{children:ReactNode,caption:string}){
 const [zoom,toggle]=useState(false)
 return <figure><div className={zoom?'doe-zoom':''} tabIndex={zoom?0:undefined}>{children}</div>
   <figcaption>{caption}　<button onClick={()=>toggle(!zoom)} aria-pressed={zoom}>{zoom?'기본 배율':'확대'}</button></figcaption></figure>
}
const download=(text:string,type:string)=>'data:text/'+type+';charset=utf-8,'+encodeURIComponent('\uFEFF'+text)
export function Doe(){
 const [scenario,change]=useState(0),[metric,measure]=useState<Metric>('opens')
 const [seed,assign]=useState(731),[lot,block]=useState(1),[status,record]=useState<LogState>('complete')
 const [path,highlight]=useState(0)
 const runs=design(seed,scenario,status),{cells,fx}=analyze(runs,metric)
 const unit=metric==='section'?'%p':units[metric]
 const evidence=(m:Metric)=>{
   const result=analyze(runs,m),f=result.fx
   return names[m]+' ('+units[m]+')\n'+result.cells.map(c=>c.code+'  '+fmt(c.mean)+'  n='+c.n).join('\n')+'\n'+
    (f?'A '+fmt(f.A,true)+' / B '+fmt(f.B,true)+' / AB '+fmt(f.AB,true)+' / 차이의 차이 '+fmt(f.difference,true)+' '+(m==='section'?'%p':units[m]):'결측 · 효과 해석 보류')
 }
 const affected=runs.find(r=>r.lot===2&&r.cell===3&&r.rep===2)!
 const lotResult=analyze(runs.filter(r=>r.lot===lot),metric)
 const note=status==='missing'?'Open 기록이 빠져 전기적 개선 판단은 보류한다. Gap과 단면 기록은 남아 있다.':cases[scenario][1]
 const report=['APEL M7 · Educational Example · 실제 측정 및 출하 판정용으로 사용할 수 없음',
  '가상 사례 '+(scenario+1)+' · '+cases[scenario][0]+' / Seed '+seed+' / '+states[logs.indexOf(status)],
  'A− 중앙 지지 / A+ 중앙과 외곽 지지\nB− 질소 보관 / B+ 공기 노출\nLot 3개 × 조합 4개 × 독립 Coupon 2개',
  ...metrics.map(evidence),'해석\n'+note,'다음 확인\n'+(status==='missing'?affected.id+' 원본 신호 확보 또는 해당 응답 보류':cases[scenario][2]),
  ...protocol.map(([a,b])=>a+'\n'+b),'실제 시험 전 기입\n시편 ID / Lot / 승인한 환경 조건 / 검출 기준 / 표본 수 근거 / 재검 사유 / 결과 승인자'
 ].join('\n\n')
 function reset(){change(0);measure('opens');assign(731);block(1);record('complete');highlight(0)}
 return <main className="doe">
  <div className="chapter-index"><a href="#contents">전체 목차</a><nav aria-label="장 바로가기">{[1,2,3,4,5,6,7,8,9,10].map(n=><a key={n} href={'#chapter/'+n} aria-current={n===9?'page':undefined}>{String(n).padStart(2,'0')}</a>)}</nav></div>
  <header><span className="book-overline">제 9 장　/　{subject}</span><h1>{title}</h1>
    <p>8장에서 A3 접합부의 작은 틈을 찾았다. 지그를 바꾸면 접촉 부족이 해소될까? Cu 표면이 충분히 젖지 않았다면 간격을 줄여도 Open이 남을 수 있다. 두 가설을 네 조합으로 나누어 보자.</p>
  <DeepLink n={9}/></header>
  <div className="doe-factors">
   <div><b>A　지지 방식</b><p>− 중앙 지지　 /　 + 중앙과 외곽 지지</p></div>
   <div><b>B　Cu 표면 이력</b><p>− 질소 보관　 /　 + 공기 노출</p></div>
  </div>
  <section className="doe-lab">
    <div className="doe-top"><div><small>EDUCATIONAL EXAMPLE　/　가상 Coupon 24개</small><h2>두 선의 기울기를 비교해 보세요</h2></div><button className="doe-reset" onClick={reset}>초기화</button></div>
    <Pick name="가상 사례" labels={cases.map(c=>c[0])} active={scenario} onPick={i=>{change(i);measure('opens')}}/>
    <div className="doe-pair">
     <div><Pick name="측정 응답" labels={metrics.map(m=>names[m])} active={metrics.indexOf(metric)} onPick={i=>measure(metrics[i])}/>
     <Figure caption="DE01 · 점은 조합 평균이다. 선은 같은 표면 이력에서 지지만 바꾼 두 평균을 잇는다."><Interaction runs={runs} metric={metric}/></Figure></div>
     <div className="doe-summary" aria-live="polite">
       <h3>{names[metric]} <small>· {units[metric]} {metric==='opens'?' / 10분':''}</small></h3>
       <table><thead><tr><th>표면 이력</th><th>A−</th><th>A+</th><th>지지 효과</th></tr></thead><tbody>
         {[0,2].map(i=><tr key={i}><th scope="row">{i?'B+ 공기':'B− 질소'}</th>{[i,i+1].map(k=><td key={k}>{fmt(cells[k].mean)}<small>n={cells[k].n}</small></td>)}<td>{fx?fmt(i?fx.high:fx.low,true):'보류'}</td></tr>)}
       </tbody></table>
       {fx?<><div className="doe-effects">{(['A','B','AB'] as const).map(k=><div key={k}><small>{k==='AB'?'상호작용':'주효과'} {k}</small><b>{fmt(fx[k],true)}</b></div>)}</div>
         <small>효과 단위 {unit} · 차이의 차이 {fmt(fx.difference,true)} {unit}</small></>:
         <p role="status">한 조합의 기록이 빠져 효과 해석을 보류합니다. 점은 남은 관찰의 평균입니다.</p>}
     </div>
    </div>
    <aside className="doe-read"><b>교수자의 판독</b><p>{metric==='opens'?note:metric==='gap'?'두 보관군 모두 지지를 보강하면 A3와 B2의 간격 차이가 평균 1.60 µm 줄었다. Open 탭으로 돌아가 같은 크기의 전기적 개선이 뒤따랐는지 보자.':'공기 노출군에서는 지지 방식과 관계없이 6개 중 4개에서 의심 형상이 보인다. 절단 위치와 연마 흔적도 형상에 영향을 준다. 산화나 불량 원인을 확정하려면 독립 증거가 더 필요하다.'}</p>
    {metric==='opens'&&fx&&<p><b>다음 확인　</b>{cases[scenario][2]}</p>}</aside>
    <div className="doe-log"><h3>같은 자료에서 Open 신호 하나를 잃었다면?</h3>
     <Pick name="기록 상태" labels={states} active={logs.indexOf(status)} onPick={i=>{record(logs[i]);measure('opens')}}/>
     <p>{affected.id} · {status==='complete'?'현재 모든 기록이 있다. 신호 결측을 선택해 관측 수와 그래프를 비교한다.':status==='missing'?'전기 계측 로그가 누락됐다. 빈칸을 Open 0회로 대체하지 않는다. 이 실습은 균형 비교를 위해 해당 응답의 효과를 보류한다.':'저장된 원본 파형을 같은 규칙으로 재판독했다. 새 Coupon은 추가되지 않았다. CSV의 log_status에 이력이 남는다.'}</p>
    </div>
  </section>
  <article>
   <section><small>01　/　FACTORIAL EFFECTS</small><h2>평균 하나로 결정하면 무엇을 놓칠까?</h2>
    <p>첫 사례에서 질소 보관군의 Open은 6회에서 1회로, 공기 노출군은 8회에서 7회로 줄었다. 두 단순효과는 각각 −5회와 −1회다. 이를 평균한 A의 주효과는 −3회다. 하지만 공기 노출군에 지그를 적용하면서 매번 3회가 줄어들 것으로 기대하면 개선 폭을 과대평가한다.</p>
    <p>이제 ‘효과 역전’을 선택해 보자. 한쪽에서 5회 줄고 다른 쪽에서 5회 늘어 A의 주효과가 0이 된다. 두 조건 모두 지그의 영향을 받았다. 그래서 공정 변경을 결정할 때는 각 표면 이력에서 지지 효과의 방향부터 확인한다.</p>
    <details><summary>상호작용 AB가 차이의 차이의 절반인 이유</summary>
      <p>이 장에서는 ±1 부호의 두 수준 요인실험 관례를 쓴다. AB의 부호가 양인 두 조합과 음인 두 조합의 평균을 뺀다. 식을 정리하면 AB = [지지 효과(B+) − 지지 효과(B−)] / 2이다. 첫 사례는 [−1 − (−5)] / 2 = +2회다. 차이의 차이는 +4회이며 ±1 회귀모형의 곱항 계수는 +1회다. 보고서에는 계산 관례를 함께 적는다. [3]</p>
      <p>간헐 Open은 같은 관찰 시간 동안의 횟수, 단면 징후는 0 또는 1을 100배 한 비율이다. 비율의 차이는 %p로 표시한다. 이 그래프는 원래 척도의 기술 통계다. 선이 평행하지 않아도 통계적으로 유의하다는 결론은 낼 수 없다.</p>
    </details>
   </section>
   <section><small>02　/　RANDOMIZED BLOCKS</small><h2>24개를 어떻게 나눠야 같은 조건에서 비교할까?</h2>
    <p>첫 Lot을 모두 중앙 지지에 쓰고 다음 Lot에만 외곽 지지를 추가하면 Lot 차이도 지지 효과처럼 보인다. 각 Lot 안에서 네 조합을 모두 만들면 같은 재료 묶음 안에서 조건을 비교할 수 있다. [2]</p>
    <div className="doe-pair doe-layout">
      <Figure caption="DE02 · 번호는 실행 순서다. 삼각형은 지지 위치이며 실제 패널 배치는 생략했다."><Layout runs={runs} lot={lot}/></Figure>
      <div><Pick name="Lot 선택" labels={['Lot 1','Lot 2','Lot 3']} active={lot-1} onPick={i=>block(i+1)}/>
       <p>Lot {lot} · 4조합 × 독립 반복 2개</p>
       <div className="doe-block-result"><b>{names[metric]} · Lot {lot}</b>
       <p>{lotResult.fx?'주효과 A '+fmt(lotResult.fx.A,true)+' / B '+fmt(lotResult.fx.B,true)+' / AB '+fmt(lotResult.fx.AB,true)+' '+unit:'이 Lot의 기록이 빠져 비교를 보류한다.'}</p>
       <small>위에서 고른 응답의 Lot별 결과다. 균형이 맞으면 세 Lot 효과의 평균은 전체 효과와 같다.</small></div>
       <button className="doe-action" onClick={()=>assign(seed===999999?1:seed+1)}>배정 다시 섞기</button> <small>Seed {seed}</small>
       <p>Seed를 바꾸면 시편 배정과 실행 순서가 달라진다. 가상 응답은 Lot·조합·반복에 고정된다. 다시 섞어도 새 실험 근거가 생기지 않는다. 검토할 자료는 화면을 떠나기 전에 저장한다.</p>
      </div>
    </div>
    <details className="doe-runs"><summary>전체 실행 순서와 Coupon별 원자료 보기 · 24행</summary>
      <div className="doe-scroll" tabIndex={0}><table><thead><tr>{['순서','Coupon','조합','반복','Gap (µm)','Open (회)','단면 징후','전기 기록'].map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{runs.map(r=><tr key={r.id}><td>{r.order}</td><td>{r.id}</td><td>{codes[r.cell]}</td><td>{r.rep}</td><td>{r.gap.toFixed(1)}</td><td>{r.opens??'결측'}</td><td>{r.section?'관찰':'미관찰'}</td><td>{r.status}</td></tr>)}</tbody></table></div>
      <p>CSV의 A_support와 B_exposure는 각각 0이 −, 1이 +다. section_sign은 징후 관찰 1, 미관찰 0이다. log_status는 complete, missing, recovered를 구별한다. 6장 좌표 대조 파일과 열 구성이 다르다.</p>
    </details>
    <div className="doe-files"><a download="APEL_M7_Coupons.csv" href={download(csv(runs,seed,scenario),'csv')}>가상 원자료 CSV 저장 ↓</a>
      <a download="APEL_M7_Plan.txt" href={download(report,'plain')}>시험 계획과 해석 TXT 저장 ↓</a></div>
   </section>
   <section><small>03　/　ENGINEERING DECISION</small><h2>접촉 부족과 미젖음을 어떻게 구별할까?</h2>
    <p>지지 보강으로 Gap이 줄었다면 기계적 변화는 관찰한 셈이다. 그 상태에서 공기 노출군에만 Open과 계면 이상이 남으면 표면 이력 가설의 우선순위가 올라간다. Cu의 상태는 전처리와 보관 조건에 따라 달라진다. 공기 노출만으로 산화막 두께나 젖음성 저하를 확정할 수 없다. [5]</p>
    <p>같은 표면 이력의 동반 시편에서 표면 분석과 젖음 시험을 진행한다. 반대로 표면 차이가 재현되지 않고 실제 가압력만 달라졌다면 하중 가설로 돌아간다. 공정 변경 전에는 별도 Lot에서 선택 조건을 재현하고, 접합 강도와 열 반복 후의 저항도 확인한다.</p>
    <h3>시험 전에 고정할 항목</h3><dl>{protocol.map(([a,b])=><div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
    <aside>이 장의 수치와 결측은 학습용으로 구성했다. 세 사례에서는 Open만 바꾸고 Gap과 단면 징후는 유지한다. 실제 장비·회사 공정의 측정값, 검정력에 근거한 표본 수 또는 출하 기준으로 사용할 수 없다.</aside>
   </section>
   <section><small>04　/　CPO INTEGRATION</small><h2>전기적 개선이 광결합 개선도 보장할까?</h2>
    <div className="doe-pair doe-package"><Figure caption="DE03 · 가상 CPO 단면. 강조한 경로 외의 배선과 방열 구조는 생략했다."><Package path={path}/></Figure>
      <div><Pick name="CPO 경로" labels={['전기','광학','열']} active={path} onPick={highlight}/>
      <p>{['ASIC과 PIC의 접합부가 RDL로 이어진다. 지지 변경 후 간헐 Open과 접합부 저항을 비교한다.','PIC의 모드와 Fiber가 만나는 곳은 A3의 전기 접점에서 떨어져 있다. 지그를 풀기 전후로 두 기준점의 상대 위치와 삽입손실을 기록한다.','ASIC에서 열전달층을 지나 Heat spreader로 가는 한 경로다. 지그를 바꾸면 열 경계도 바뀔 수 있으므로 동일 전력에서 접합부와 광포트의 온도를 확인한다.'][path]}</p>
      <p>다음 설계에서는 도통, 광손실과 온도를 같은 시편 ID와 시간축에 묶는다. 어느 응답을 개선하면서 다른 응답을 악화시켰는지 확인할 수 있다. [6]</p></div>
    </div>
   </section>
  </article>
  <Seminar n={9} view={id=>{change(id==='reverse'?2:0);measure('opens');record('complete');document.querySelector('.doe-lab')?.scrollIntoView()}}/>
  <details><summary>Technical Glossary · DOE 용어</summary>{glossary.map(([a,b])=><p key={a}><b>{a}</b>　{b}</p>)}</details>
  <details className="doe-refs"><summary>강의 근거와 적용 한계 · {refs.length}건</summary>{refs.map(([a,b,url],i)=><p key={a}><a href={url} target="_blank" rel="noreferrer">[{i+1}] {a} ↗</a><br/>{b}</p>)}</details>
  <nav className="book-turn"><a href="#chapter/8">← 8장 · 불량 분석</a><a href="#chapter/10">10장 · 통합 설계 검토 →</a></nav>
 </main>
}
