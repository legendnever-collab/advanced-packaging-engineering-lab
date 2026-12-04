import {useState} from "react";
import {Head,Diagram,Refs,Action,Variant} from "../Shared";
import {architectures,failures,decisions,steps,references,glossary} from "../store";
export function Architecture({id}:{id:string}){
 const a=architectures.find(x=>x.id===id)??architectures[3];
 return <><Head kicker="PACKAGE ARCHITECTURE" title="Package 구조 비교" desc="신호가 어느 계면에서 들어오고, 어떤 수직 연결을 거쳐 다음 계면으로 나가는지 비교합니다."/><a className="action" href="#build-up">M1 · PCB/HDI 및 FC-BGA Build-up 실습 →</a>
 <div className="tabs">{architectures.map(x=><a key={x.id} className={x===a?"on":""} href={"#architecture/"+x.id}>{x.name}</a>)}</div>
 <section className="panel viewer"><Diagram id={a.assetId}/><div className="inspect"><div className="kicker">{a.level}</div><h2>{a.name}</h2><p>{a.function}</p><p>{a.trade}</p>{a.id==="glass"&&<Action to="process/proc-tgv">공정 흐름 열기</Action>}</div></section>
 <section className="panel"><h2>구조별 비교</h2><div className="tablewrap"><table><thead><tr>{["구조","Core / dielectric","수직 연결","연결 범위"].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{architectures.map(x=><tr key={x.id} className={x===a?"chosen":""}><th><a href={"#architecture/"+x.id}>{x.name}</a></th><td>{x.core}</td><td>{x.via}</td><td>{x.function}</td></tr>)}</tbody></table></div></section><Refs ids={a.referenceIds}/></>
}
export function Failure({id}:{id:string}){
 const f=failures.find(x=>x.id===id)??failures[0];
 return <><Head kicker="FAILURE ANALYSIS" title="Failure Mechanism" desc="같은 증상을 설명할 수 있는 가설을 세우고 이를 구별할 검사 위치와 방법을 선택합니다."/>
 <div className="tabs">{failures.map(x=><a key={x.id} className={x===f?"on":""} href={"#failure/"+x.id}>{x.title}</a>)}</div>
 <section className="panel"><div className="kicker">EDUCATIONAL EXAMPLE</div><h2>{f.obs}</h2><div className="viewer separated"><Variant key={f.id} ids={f.id==="fail-void"?["E001-04","E001-02","E001-03"]:["E002-02","E002-04"]}/><div><h3>Research hypothesis</h3><p>{f.mechanism}</p><h3>경쟁 가설</h3><p>{f.alternative}</p></div></div><div className="pair"><div className="note"><h3>구별하는 검사</h3><p>{f.inspect}</p></div><div className="note"><h3>Engineering decision</h3><p>{f.decision}</p></div></div>
 <Action to={"decision/"+decisions.find(d=>d.failureId===f.id)?.id}>판단 사례 풀기</Action></section><section className="panel"><h2>관련 공정</h2>{f.processIds.map(id=><a className="row" key={id} href={"#process/"+id}>{steps.find(s=>s.id===id)?.title}<span>›</span></a>)}</section><Refs ids={f.referenceIds}/></>
}
export function Decision({id}:{id:string}){
 const d=decisions.find(x=>x.id===id)??decisions[0], [choice,pick]=useState(-1);
 return <><Head kicker="ENGINEERING DECISION CENTER" title="Engineering Decision" desc="다음 실험을 선택하고 그 결과로 어떤 가설을 구별할 수 있는지 검토합니다."/><a className="textlink" href="#chapter/10">10장 · Chiplet / HBM / CPO 통합 설계 검토 →</a><div className="tabs">{decisions.map(x=><a key={x.id} href={"#decision/"+x.id} className={x===d?"on":""}>{x.id==="dec-void"?"Via 저항 사례":"Glass crack 사례"}</a>)}</div>
 <section className="panel scenario"><div className="kicker">EDUCATIONAL EXAMPLE</div><h2>{d.title}</h2><p>{d.context}</p><h3>먼저 수행할 조치</h3><div className="choices">{d.choices.map(([s],i)=><button key={s} aria-pressed={i===choice} onClick={()=>pick(i)}><b>{String.fromCharCode(65+i)}</b>{s}</button>)}</div>
 {choice>=0&&<div aria-live="polite" className="note feedback"><h3>판단 근거</h3><p>{d.choices[choice][1]}</p></div>}<a className="textlink" href={"#failure/"+d.failureId}>연결된 Failure 분석 →</a></section><Refs ids={failures.find(f=>f.id===d.failureId)!.referenceIds}/></>
}
export function Intel({id}:{id:string}){
 const rows=id?references.filter(x=>x.id===id||id==="lg"&&x.id.startsWith("ref-lg")):references;
 return <><Head kicker="TECHNOLOGY INTELLIGENCE" title="Reference Inventory" desc="교재, 공개 제품 설명, 공정 실험이 뒷받침하는 주장과 적용 한계를 확인합니다."/><div className="tabs"><a className={!id?"on":""} href="#intel">전체 자료 ({references.length})</a><a className={id==="lg"?"on":""} href="#intel/lg">LG이노텍 공개 기술</a></div>
 {rows.map(r=><section className="panel reference" key={r.id}><div className="kicker">{r.kind}</div><h2>{r.title}</h2><small>{r.locator}</small><p>{r.scope}</p><div className="note"><b>적용 한계</b> {r.limit}</div><a className="textlink" href={r.url} target="_blank" rel="noreferrer">원문 출처 열기 ↗</a></section>)}{!rows.length&&<p>해당 Reference가 없습니다.</p>}</>
}
export function Glossary(){
 const [q,set]=useState("");const rows=glossary.filter(g=>g.slice(0,3).join(" ").toLowerCase().includes(q.trim().toLowerCase()));
 return <><Head kicker="TECHNICAL GLOSSARY" title="기술 용어 검색" desc="영문 용어, 약어 또는 한글 설명으로 검색하고 관련 공정으로 이동합니다."/><section className="panel"><input className="searchbox" aria-label="용어 검색" autoFocus type="search" placeholder="TGV, 과도금층, 종횡비…" value={q} onChange={e=>set(e.target.value)}/><p aria-live="polite">{rows.length}개 용어</p>{rows.map(([n,a,t,r])=><div className="term" key={n}><h3>{n} <small>{a}</small></h3><p>{t}</p><a className="textlink" href={"#"+(r.startsWith("proc-")?"process/"+r:r)}>관련 항목 →</a></div>)}{!rows.length&&<p>일치하는 용어가 없습니다. 다른 용어를 입력하세요.</p>}</section></>
}
