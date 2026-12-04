import {Seminar,DeepLink} from './Seminar'
import {useState,type ReactNode} from 'react'
import {Stack,Modes} from '../../illustrations/decision/Frames'
import {cases,review,summary,labels,metrics,limits,paths,units,valueText} from '../models/decision'
import {title,subject,notes,refs,sequence,glossary} from '../../content/book/decision'
import './review.css'

function Pick({name,items,active,set}:{name:string,items:string[],active:number,set:(x:number)=>void}){
 return <div className="dr-pick" role="group" aria-label={name}>{items.map((s,i)=>
 <button key={s} aria-pressed={active===i} onClick={()=>set(i)}>{s}</button>)}</div>
}
function Figure({children,caption}:{children:ReactNode,caption:string}){
 const [zoom,toggle]=useState(false)
 return <figure><div className={zoom?'dr-zoom':''} tabIndex={zoom?0:undefined}>{children}</div>
 <figcaption>{caption}　<button onClick={()=>toggle(!zoom)} aria-pressed={zoom}>{zoom?'기본 배율':'확대'}</button></figcaption></figure>
}
const threshold=(i:number)=>(i?'≤ ':'≥ ')+limits[i]+' '+units[i]
const fmt=(n:number|null)=>n===null?'미측정':n.toFixed(1)+' µm'
const choices=['A 우선','B 우선','두 후보 병행','보류·재설계']
export function Review(){
 const [a,select]=useState(0),[path,show]=useState(0),[scenario,change]=useState(0)
 const [offset,move]=useState(0),[w,resize]=useState(3),[choice,pick]=useState(3),[memo,write]=useState('')
 const sample=cases[scenario],results=sample.rows.map(r=>review(r,offset,w))
 const row=sample.rows[a],result=results[a],conclusion=summary(results)
 const required=results.map(r=>r.status.flatMap((s,i)=>s==='충족'?[]:[i]))
 const actions=Array.from(new Set(required.flat()))
 const plan=(actions.length?actions:[0,1,2,3]).map(i=>paths[i]+' · '+notes[i][3])
 const conflict=choice<2?required[choice].length>0:choice===2&&actions.length>0
 const caution=conflict?'선택한 후보에 이탈 또는 미측정 항목이 있습니다. 재검증 조건을 먼저 기록하세요.':'후속 검증을 위한 판단입니다. 양산 승인에는 추가 근거가 필요합니다.'
 function reset(){select(0);show(0);change(0);move(0);resize(3);pick(3);write('')}
 const file=['APEL M8 · Educational Example / 가상 설계 검토',sample.name+' · 동일 연산·HBM·광 I/O 요구, Glass Interposer',
  '초기 오프셋 '+fmt(offset)+' / 모드 반경 '+fmt(w)+' / 동일 Gaussian, 평행, 한 축',
  ...results.flatMap((r,j)=>['',labels[j]+'　'+r.verdict,
    'PIC '+fmt(sample.rows[j].pic)+' / FAU '+fmt(sample.rows[j].fau)+' / 상대 오프셋 '+fmt(r.delta),
    ...metrics.map((m,i)=>[m,valueText(r.values[i],i),threshold(i),r.status[i]].join(' | '))]),
  '',conclusion,'검토자 선택 · '+choices[choice],caution,'판단 근거와 기각 조건 · '+(memo.trim()||'미작성'),
  '',...plan,'8장 위치 등록 및 대조 검사 → 9장 Lot별 독립 반복. 수치와 기준은 자체 가상값이다.',
  '출처와 적용 범위',...refs.map(([s,n,u])=>s+' · '+n+' '+u)].join('\r\n')
 return <main className="lecture dr">
 <div className="chapter-index"><a href="#contents">전체 목차</a><nav aria-label="장 바로가기">{Array.from({length:10},(_,i)=><a key={i} href={'#chapter/'+(i+1)} aria-current={i===9?'page':undefined}>{String(i+1).padStart(2,'0')}</a>)}</nav></div>
 <header className="lecture-heading"><span className="book-overline">제 10 장　/　{subject}</span><h1>{title}</h1>
 <p>HBM은 두 단면에서 모두 왼쪽에 있습니다. 이번에는 Compute만 옮겨 보죠. I/O 위에 쌓으면 두 칩 사이 배선은 짧아집니다. 그러면 아래쪽 I/O에서 발생한 열은 어디로 빠질까요?</p><DeepLink n={10}/></header>
 <section className="dr-lab">
 <div className="dr-top"><Pick name="구조" items={labels} active={a} set={select}/><Pick name="경로" items={paths} active={path} set={show}/></div>
 <Figure caption={'DR0'+(a+1)+' · 공통 RDL 상면 기준 · 대표 경로만 표시 · 비축척'}><Stack path={path} stack={a===1}/></Figure>
 <article aria-live="polite"><h2>{notes[path][0]}</h2><p>{notes[path][1]}</p><p>{notes[path][2]}</p><p><b>확인 실험　</b>{notes[path][3]}</p></article>
 </section>
 <details><summary>공정 순서와 장비 선택 근거</summary>{sequence.map(([k,v])=><p key={k}><b>{k}</b><br/>{v}</p>)}</details>
 <section className="dr-case">
 <span className="book-overline">EDUCATIONAL EXAMPLE　/　동일 요구 조건</span>
 <h2>어느 조건에서 선택이 바뀔까요?</h2>
 <p>두 후보의 가상 시험 기록을 함께 바꿔 보세요. 각 열은 같은 부하와 냉각 조건에서 비교합니다. 외곽 접점 변위와 광축의 이동은 서로 다른 위치에서 읽습니다.</p>
 <Pick name="시험 이력" items={cases.map(c=>c.name)} active={scenario} set={change}/>
 <div className="dr-controls">
 <label>조립 초기 오프셋 <b>{fmt(offset)}</b><input type="range" min="-2" max="2" step="0.1" value={offset} onChange={e=>move(+e.target.value)}/></label>
 <label>모드 반경 w <b>{fmt(w)}</b><input type="range" min="1" max="6" step="0.1" value={w} onChange={e=>resize(+e.target.value)}/></label>
 </div>
 <div className="dr-results" aria-live="polite">
 <table><thead><tr><th>검토 항목</th>{labels.map((s,j)=><th key={s}><button aria-pressed={j===a} onClick={()=>select(j)}>{s}</button></th>)}</tr></thead>
 <tbody>{metrics.map((m,i)=><tr key={m}><th scope="row">{m}<small>{threshold(i)}</small></th>{results.map((r,j)=><td key={j}>{valueText(r.values[i],i)}<small data-grade={r.status[i]}>{r.status[i]}</small></td>)}</tr>)}
 <tr><th>판정</th>{results.map((r,j)=><td key={j}>{r.verdict}</td>)}</tr></tbody></table>
 <div className="dr-answer"><strong>{conclusion}</strong>{results.map((r,j)=><p key={j}>{j?'B':'A'}　{required[j].map(i=>metrics[i]+' '+r.status[i]).join(' · ')||'네 항목 모두 충족'}</p>)}</div>
 </div>
 <p className="dr-limit">기준과 측정 기록은 모두 교육용 가상값입니다. D2D 시간 여유는 클수록 유리합니다. 나머지는 상한을 적용합니다. 판정은 반올림 전 값으로 하며 한 항목의 여유로 다른 항목의 이탈을 상쇄하지 않습니다. 조건 이탈을 먼저 표시하고 누락도 함께 기록합니다.</p>
 </section>
 <section className="dr-mode">
 <span className="book-overline">ENGINEERING ESTIMATION　/　광축에 수직인 한 방향</span>
 <h2>두 기준점의 차이를 모드에 옮겨 봅시다</h2>
 <Pick name="모드 비교" items={labels} active={a} set={select}/>
 <Figure caption={'DR03 · '+labels[a]+' · FAU 중심 기준, +z 위쪽'}><Modes delta={result.delta} w={w}/></Figure>
 <div className="dr-delta"><b>상대 오프셋 d = {fmt(result.delta)}</b><p>초기 {fmt(offset)} ＋ PIC 이동 {fmt(row.pic)} − FAU 이동 {fmt(row.fau)}</p>
 <strong>정렬 추가 손실　{valueText(result.values[3],3)}</strong></div>
 <p>{result.delta===null?'FAU 위치가 빠져 PIC의 상대 위치를 그릴 수 없습니다. 같은 시점의 두 기준점 기록을 복구하세요.':'초기 오프셋을 '+fmt(row.fau!-row.pic)+'로 맞추면 선택한 상태의 모드 중심이 겹칩니다. 다른 온도와 다른 후보에서도 유리한지 표를 다시 확인하세요.'}</p>
 <details><summary>Gaussian 중첩식과 적용 한계</summary><p>{notes[3][2]}</p><p>가상 단일모드 PIC–FAU의 동일 파장·편광과 평면 파면을 가정합니다. 축 방향 간격, 각도, 반사, 모드 불일치와 기본 삽입 손실은 제외했습니다. 반경은 두 모드에 같이 적용됩니다. 슬라이더 범위는 감도 관찰용입니다. 온도에서 변위를 예측하는 해석은 포함하지 않습니다.</p></details>
 </section>
 <Seminar n={10} view={id=>{select(1);show(id==='wide'?3:1);change(id==='wide'?0:1);move(0);resize(5);document.querySelector('.dr-lab')?.scrollIntoView()}}/>
  <section className="dr-plan"><span className="book-overline">DECISION REVIEW　/　후속 검증</span>
 <h2>선택을 뒤집을 관찰을 남기세요</h2>
 <p>기준 조립에서 B는 시간 여유가 커도 광결합이 걸림돌입니다. 지그를 바꾼 사례에서 A는 왜 제외될까요? 같은 위치의 단면과 저항 기록에서 어떤 증거가 나오면 판단을 바꿀지 적어 보세요.</p>
 <Pick name="검토자 선택" items={choices} active={choice} set={pick}/>
 <p role="status">{caution}</p>
 <label>판단 근거와 기각 조건<textarea rows={3} value={memo} onChange={e=>write(e.target.value)} placeholder="예: 냉각 제한에서 매립 I/O의 온도 이탈이 재현되면 B의 냉각 경로를 다시 설계한다."/></label>
 <h3>현재 조건의 확인 실험</h3>{plan.map(line=><p key={line}>{line}</p>)}
 <div className="dr-tools"><a download="APEL_M8_Review.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent('\uFEFF'+file)}>검토 기록 TXT 저장 ↓</a><button onClick={reset}>초기화</button></div>
 <p className="dr-limit">화면을 떠나면 입력이 지워집니다. 시험 이력을 바꿔도 검토자 선택과 메모는 유지되므로 저장 전에 확인하세요.</p>
 <a href="#chapter/8">8장 · 검사 위치와 대조점 →</a>　<a href="#chapter/9">9장 · Lot별 요인실험 →</a></section>
 <details><summary>Technical Glossary</summary>{glossary.map(([k,v])=><p key={k}><b>{k}　</b>{v}</p>)}</details>
 <details className="dr-refs"><summary>공개 근거와 적용 범위 · 7건</summary>{refs.map(([k,v,u])=><p key={k}><a href={u} target="_blank" rel="noreferrer">{k} ↗</a><br/>{v}</p>)}</details>
 <nav className="book-turn"><a href="#chapter/9">← 9장 · 요인실험</a><a href="#contents">전체 목차 →</a></nav></main>
}
