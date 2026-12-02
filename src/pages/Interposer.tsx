import {useState} from "react";
import assets from "../../visual-library/v1/adopted.json";
import refs from "../../visual-library/v1/REFERENCE_REGISTER.json";
import course from "../../content/interposer.json";
import {Head} from "../Shared";

const drawings=import.meta.glob("../../visual-library/v1/assets/*/*.svg",{eager:true,query:"?raw",import:"default"}) as Record<string,string>;
type Asset=typeof assets[number];
function Section({asset}:{asset:Asset}){
 const [view,setView]=useState(0),[part,setPart]=useState("");
 const state=asset.states[view];
 const original=drawings["../../visual-library/v1/"+state.svgPath];
 const marked=part?original.replace('id="'+part+'"','id="'+part+'" style="fill:#ffb000;stroke:#6d3700;stroke-width:2"'):original;
 return <section><h2>Die–Board 경로 추적</h2><p>{asset.description}</p><div className="choices">
 <label>단면<select aria-label="단면" value={view} onChange={e=>{setView(Number(e.target.value));setPart("")}}>{asset.states.map((s,i)=><option value={i} key={s.stateId}>{s.title}</option>)}</select></label>
 <label>Board I/O 도체<select aria-label="Board I/O 도체" value={part} onChange={e=>{setPart(e.target.value);setView(0)}}><option value="">전체 경로</option>{asset.net.map(n=><option key={n.id} value={n.id}>{n.label}</option>)}</select></label></div>
 <img className="section-img" alt={asset.title+" · "+state.title} src={"data:image/svg+xml,"+encodeURIComponent(marked)}/>
 <p>{state.stateId} · Rev {asset.revision} · {state.datum} · Educational Example (비축척)</p><p>{state.startInterface} → {state.endInterface}</p>
 {(part.endsWith("-bump")||part.endsWith("-joint"))&&<p><a href={part.endsWith("-joint")?"#bonding/joint":"#bonding/die"}>선택한 접합의 M4 공정 보기</a></p>}
 <details><summary>도면 근거와 적용 조건</summary><p>{state.useCondition}</p>{asset.refs.map(k=>{const [title,section,url]=refs[k as keyof typeof refs];return <p key={k}>{url?<a href={url}>{title}</a>:title} · {section}</p>})}</details></section>
}
function Decision(){
 const [candidate,choose]=useState(""),[measure,select]=useState(""),[why,explain]=useState(""),[show,submit]=useState(false);
 return <section><h2>구조 선정 실습</h2><p>동일한 Die pad map과 Board land를 유지한다. 조립 업체는 별도 Interposer attach 공정을 추가하기 어렵고, 고객은 Reflow 후 평탄도를 우선 평가한다. 후보들의 수율과 Warpage 측정값은 아직 없다.</p>
 <div className="choices"><label>후보 구조<select aria-label="후보 구조" value={candidate} onChange={e=>{choose(e.target.value);submit(false)}}><option/>{course.candidates.map(([v])=><option key={v}>{v}</option>)}</select></label>
 <label>추가 측정 한 가지<select aria-label="추가 측정 한 가지" value={measure} onChange={e=>{select(e.target.value);submit(false)}}><option/>{course.measurements.map(([v])=><option key={v}>{v}</option>)}</select></label></div>
 <label>선정 근거와 판단을 뒤집을 관찰<textarea value={why} onChange={e=>{explain(e.target.value);submit(false)}}/></label>
 <button disabled={!candidate||!measure||!why.trim()} onClick={()=>submit(true)}>결정 검토</button>
 {show&&<div role="status"><p>{candidate==="Glass core substrate"?"A006은 별도 attach 제약을 충족한다. 실제 평탄도는 Assembly에서 확인한다.":candidate==="Organic interposer"?"통합형 Organic 후보는 가능하다. 공급사가 제시한 실제 접합 순서를 확인한다.":"V1의 별도 Interposer 구조에는 추가 attach가 있다. 이 구조를 유지하려면 조립 제약을 재협의해야 한다."}</p><p>{course.measurements.find(([v])=>v===measure)?.[1]}</p>{measure!=="열팽창"&&<p>선택한 시험은 해당 위험을 확인한다. 고객의 평탄도 판단에는 온도별 Warpage 데이터가 추가로 필요하다.</p>}</div>}</section>
}
export function Interposer({id}:{id:string}){
 const asset=assets.find(a=>a.id===id)??assets.find(a=>a.id==="A005")!;
 const [count,setCount]=useState(""),[reason,setReason]=useState(""),[checked,check]=useState(false);
 return <article className="m1"><Head kicker="M3 · PACKAGE ARCHITECTURE" title="Interposer와 Glass core의 선택" desc="동일한 Die pad에서 Board land까지 경로를 따라가며 재료와 조립 계면을 구분합니다."/>
 <section><h2>동일한 Assembly에서 후보 비교</h2>{course.candidates.map(([title,body])=><p key={title}><b>{title}</b> · {body}</p>)}
 <details><summary>Published Data와 적용 범위</summary><p><a href="https://www.shinko.co.jp/english/product/package/substrate/i-thop.php">SHINKO i-THOP</a>은 통합형 Organic 구조의 공개 사례다. 범용 Organic 설계의 계면 수는 개별 단면에서 확인한다.</p><p><a href="https://go.murata.com/rs/382-MEZ-125/images/AS_2015-008_Continental-2015-2_Email-Thanks_Leaflet_206.pdf">Murata LTCC</a>는 Glass-ceramic multilayer와 동시 소성한 금속 도체 사례다. 이 자료만으로 미세 RDL Interposer의 Pitch·수율·열팽창을 정할 수 없다.</p></details></section>
 <nav className="m3-assets" aria-label="V1 구조 선택">{assets.map(a=><a key={a.id} href={"#interposer/"+a.id} aria-current={a.id===asset.id?"page":undefined}>{a.title}　</a>)}</nav><Section asset={asset} key={asset.id}/>
 <section><h2>조립 계면 판독</h2><p>A005와 A006에서 부품 사이 전기 접합을 통과하는 높이만 센다. Die attach와 BGA를 포함하고 각 Via–Pad 접촉은 제외한다.</p>
 <label>A005 / A006 접합 단계 수<select aria-label="A005 / A006 접합 단계 수" value={count} onChange={e=>{setCount(e.target.value);check(false)}}><option/><option>2 / 2</option><option>3 / 2</option><option>3 / 3</option></select></label>
 <label>두 경로가 달라지는 위치와 이유<textarea value={reason} onChange={e=>{setReason(e.target.value);check(false)}}/></label><button disabled={!count||!reason.trim()} onClick={()=>check(true)}>경로 확인</button>
 {checked&&<p role="status">{count==="3 / 2"?"단계 수가 일치한다.":"A005의 하부 RDL 다음 접합을 다시 확인한다."} A005는 Die attach → Interposer–Substrate joint → BGA, A006은 Die attach → BGA다. 작성한 설명과 대조한다.</p>}</section>
 <Decision/><p><a href="#process/proc-tgv">TGV 형성</a> · <a href="#process/proc-plate">Cu 도금</a> · <a href="#lab">열팽창 계산</a> · <a href="#rdl/N1">M2 배선 추적</a></p></article>
}
