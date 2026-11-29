import {Head,Refs,Action,Stage,Variant,Icon} from "../Shared";
import {steps,lessons,materials,failures} from "../store";
export function Process({id}:{id:string}){
 const i=steps.findIndex(s=>s.id===id),s=steps[i],deep=lessons.some(l=>l.id===id);
 return <><Head kicker="PROCESS EXPLORER" title="Glass Interposer" desc="Glass core가 양면 배선 구조로 바뀌는 과정을 단면으로 살펴봅니다."/>
 <section className="panel flowpanel"><div className="sectionhead"><h2>Process flow</h2><small>교육용 대표 경로 · 6 steps</small></div>
 <div className="flow">{steps.map((p,j)=><a key={p.id} href={"#process/"+p.id} aria-current={p.id===id?"step":undefined}><span>{String(j+1).padStart(2,"0")}</span>{p.ko}</a>)}</div></section>
 <article className="panel"><div className="steptitle"><div className="symbol"><Icon name="layers" size={24}/></div><div><div className="kicker">STEP {String(i+1).padStart(2,"0")} / 06</div><h2>{s.title}</h2></div></div>
 <div className="viewer"><Stage key={id} index={i}/><div className="inspect"><h3>공정에서 달라지는 점</h3><p>{s.text}</p><dl><dt>INPUT</dt><dd>{s.input}</dd><dt>OUTPUT</dt><dd>{s.output}</dd></dl>
 {deep?<Action to={"lesson/"+id}>상세 학습 열기</Action>:<Action to={"process/"+steps[(i+1)%steps.length].id}>{i===5?"처음 단계 보기":"다음 공정 보기"}</Action>}</div></div></article>
 <div className="pair"><section className="panel"><h2><Icon name="target"/>Inspection point</h2><p>{s.gate}</p><a className="textlink" href={"#failure/"+(i===2||i===3?"fail-void":"fail-crack")}>관련 Failure 분석 →</a></section>
 <section className="panel"><h2><Icon name="book"/>상세 학습</h2>{lessons.map(l=><a className="row" key={l.id} href={"#lesson/"+l.id}>{l.title}<span>›</span></a>)}</section></div><Refs ids={s.referenceIds}/></>
}
export function Lesson({id}:{id:string}){
 const l=lessons.find(x=>x.id===id)??lessons[0],i=steps.findIndex(s=>s.id===l.id);
 return <><a className="back" href={"#process/"+l.id}>← 공정 흐름</a><Head kicker="PROCESS LESSON" title={l.title} desc={l.subtitle}/>
 <div className="pair"><Stage index={i}/><Variant ids={l.id==="proc-tgv"?["C003-01","C003-02","C003-03"]:["C005-01","C005-03"]}/></div>
 <div className="lesson"><section className="panel"><h2>공정 학습 노트</h2>{l.sections.map((s,j)=><details key={s.title} open={j===0||undefined}><summary>{s.title}</summary><p>{s.text.split(/(\[ref-[\w-]+\])/g).map((p,k)=>p.startsWith("[ref-")?<a key={k} className="textlink" href={"#intel/"+p.slice(1,-1)}>출처 ↗</a>:p)}</p></details>)}</section>
 <aside className="panel"><h2>연결된 소재</h2>{l.materialIds.map(id=>{const m=materials.find(m=>m.id===id)!;return <p key={id}><b>{m.name}</b><br/>{m.role}</p>})}<h3>Failure mechanism</h3>{l.failureIds.map(id=><a className="row" key={id} href={"#failure/"+id}>{failures.find(f=>f.id===id)?.title}<span>›</span></a>)}</aside></div><Refs ids={l.referenceIds}/></>
}
