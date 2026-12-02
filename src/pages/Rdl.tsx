import {useState} from "react";
import {Action,Head} from "../Shared";
import assembly from "../../illustrations/m1/M1-assembly.svg?raw";
import course from "../../content/rdl.json";
import manifest from "../../illustrations/m2/manifest.json";
const files=import.meta.glob("../../illustrations/m2/*.svg",{eager:true,query:"?raw",import:"default"}) as Record<string,string>;
const imageUrl=(svg:string)=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
function Diagram({id,alt}:{id:string,alt:string}){
 const file=manifest.find(a=>a.id===id)!.file;
 return <img data-drawing={id} className="section-img" alt={alt} src={imageUrl(files["../../illustrations/m2/"+file])}/>;
}
export function Assembly(){
 return <article className="m1"><Head kicker="PACKAGE ARCHITECTURE" title="Die → FC-BGA → PCB" desc="단면에서 기판 또는 Cu 배선을 선택하세요."/><section className="study-pair"><div className="assembly-map"><img className="section-img" alt="Die–FC-BGA–PCB Assembly" src={imageUrl(assembly)}/><a className="board-target" aria-label="PCB 선택" href="#build-up"/><a className="trace-target" aria-label="FC-BGA Cu 배선 선택" href="#rdl/N1"/></div><div><h2>공정으로 이동</h2><p><Action to="bonding/die">M4 · Cu Pillar와 Bonding</Action></p><p><Action to="interposer/A005">M3 · Interposer와 Glass core 비교</Action></p><p><Action to="rdl/N1">FC-BGA Cu 배선 · 미세 배선 추적</Action></p><p><Action to="build-up">PCB · PTH와 HDI Build-up</Action></p><p><Action to="process/proc-tgv">Glass Interposer · TGV 공정</Action></p></div></section></article>
}
function Diagnosis({index}:{index:number}){
 const item=course.cases[index],fields=["다음 Coupon","검사 위치","측정 방법"];
 const [values,setValues]=useState(["","",""]),[checked,check]=useState(false);
 const match=item.plans.find(row=>values.every((v,i)=>row[i]===v));
 const extra=["Post-strip","Net 종단","Net 간 통전"];
 return <><div className="study-pair"><Diagram id={"M2-"+item.key} alt={item.title+" 최종 국부 단면"}/><p>{item.observation}</p></div><p>같은 설계 좌표의 공정별 Witness coupon과 정상 대조를 짝지어 검사 조건을 선택하세요.</p><div className="choices">{fields.map((label,i)=><label key={label}>{label}<select aria-label={label} value={values[i]} onChange={e=>{setValues(values.map((v,j)=>j===i?e.target.value:v));check(false)}}><option value="">선택하세요</option>{[...item.plans.map(row=>row[i]),extra[i]].map(v=><option key={v}>{v}</option>)}</select></label>)}</div><button disabled={values.includes("")} onClick={()=>check(true)}>검사 결과 확인</button>{checked&&<p role="status">{match?match[3]:values[0]==="Post-strip"?"Strip 직후 두 Net 아래의 공통 Cu가 전류를 흘린다. 이 시점의 통전은 최종 불량을 분리하지 못한다.":"이 조합으로 가설을 분리하기 어렵다. 선택한 공정 직후 검사 대상이 존재하는지, 측정 방향이 필요한 위치를 드러내는지 확인한다."}</p>}<label>어떤 가설이 약해지며 무엇을 더 확인해야 합니까?<textarea rows={2}/></label></>
}
export function Rdl({id}:{id:string}){
 const n=id==="N2"?2:1;
 const [stage,setStage]=useState(0),[sample,setSample]=useState(0);
 return <article className="m1 rdl"><Head kicker="FC-BGA · REDISTRIBUTION LAYER" title="미세 배선 형성과 불량 판별" desc="Bump pad에서 Fan-out via pad까지 재배치되는 Net을 추적합니다."/>
 <section><h2>접속 Pad와 Net 경로</h2><div className="study-pair"><Diagram id={"M2-N"+n} alt={"N"+n+" 종단면"}/><div className="choices"><Action to="rdl/N1">N1 선택</Action><Action to="rdl/N2">N2 선택</Action></div></div><p>N{n} · P{n} → Q{n}. 점선 구간은 단면 밖에서 이어진다. 아래 횡단면 A–A′는 두 Net이 나란히 지나가는 구간을 자른다.</p></section>
 <section><h2>SAP와 mSAP 공정 단면</h2><div className="choices">{course.stages.map(([name],i)=><button key={name} aria-pressed={stage===i} onClick={()=>setStage(i)}>{name}</button>)}</div><p aria-live="polite">{course.stages[stage][1]}</p><div className="study-pair">{course.routes.map(([route,scope])=><figure key={route}><figcaption>{route}</figcaption><div className="trace-map"><Diagram id={'M2-'+route+'-'+stage} alt={route+" "+course.stages[stage][0]}/><span style={{left:n===1?"29%":"64%"}}>▼ N{n}</span></div><p>{scope}</p></figure>)}</div><div className="choices"><button disabled={!stage} onClick={()=>setStage(stage-1)}>이전 단면</button><button disabled={stage===4} onClick={()=>setStage(stage+1)}>다음 단면</button></div><p>황토색 Cu · 보라색 Resist · 연두색 Dielectric. 비축척 교육 단면이며 두 경로에서 같은 기준면과 시야를 유지한다.</p></section>
 <section><h2>불량에서 다음 검사 결정하기</h2><p>Educational Example · 가상 Coupon 관찰</p><div className="choices">{course.cases.map((v,i)=><button key={v.key} aria-pressed={sample===i} onClick={()=>setSample(i)}>{v.title}</button>)}</div><Diagnosis key={sample} index={sample}/></section><details><summary>공정 근거와 적용 범위</summary>{course.sources.map(([name,url,scope])=><p key={url}>{scope} · <a href={url}>{name}</a></p>)}</details></article>
}
