import {useState} from "react";
import {Head} from "../Shared";
import course from "../../content/build-up.json";
import library from "../../visual-library/v0/ASSET_MANIFEST.json";
import assets from "../../illustrations/m1/manifest.json";

const sections=import.meta.glob("../../illustrations/m1/*.svg",{eager:true,query:"?raw",import:"default"}) as Record<string,string>;
const originals=import.meta.glob("../../visual-library/v0/assets/{A_architecture/A00[123],B_substrate_process/B00[234]}/*-*.svg",{eager:true,query:"?raw",import:"default"}) as Record<string,string>;
function url(svg:string){return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)}
function Drawing({id}:{id:string}){
 const asset=assets.find(a=>a.id===id)!;
 return <img className="section-img" alt={asset.title} src={url(sections["../../illustrations/m1/"+asset.file])}/>;
}
function Select({label,options,value,onChange}:{label:string,options:string[],value:string,onChange:(v:string)=>void}){
 return <label>{label}<select aria-label={label} value={value} onChange={e=>onChange(e.target.value)}><option value="">선택하세요</option>{options.map(x=><option key={x}>{x}</option>)}</select></label>
}
function Endpoint({blind}:{blind:boolean}){
 const layers=[1,2,3,4].map(n=>(blind?"S":"L")+n),target=blind?1:3;
 const [start,a]=useState(""),[end,b]=useState("");
 const correct=[start,end].includes(layers[0])&&[start,end].includes(layers[target]);
 const pick=(layer:string)=>{if(!start||end){a(layer);b("")}else b(layer)};
 return <><div className="via-diagram"><Drawing id={blind?"M1-blind":"M1-pth"}/><svg viewBox="0 0 400 210" aria-hidden="true">{correct&&<path d={blind?"M146 66V89":"M136 66V159"} stroke="#007399" strokeWidth="6"/>}{[67,90,137,159].map((y,i)=><g key={y} onClick={()=>pick(layers[i])}><rect x="30" width="320" y={y-10} height="20" fill="transparent"/>{[start,end].includes(layers[i])&&<circle cx="279" cy={y} r="5" fill="#007399"/>}</g>)}</svg></div>
 <div className="choices"><Select label="시작층" options={layers} value={start} onChange={a}/><Select label="도착층" options={layers} value={end} onChange={b}/></div><p role="status">{!end||!start?"단면의 층을 순서대로 누르거나 목록에서 선택하세요.":correct?(blind?"S1의 Capture pad에서 S2 Target pad까지 Cu가 이어집니다.":"L1과 L4가 하나의 Barrel로 이어집니다. 중간층의 Clearance를 확인하세요."):"선택한 두 층에서 Cu가 Via에 직접 닿는지 다시 확인하세요."}</p></>
}
function ProcessStudy(){
 const [step,setStep]=useState(0),data=course.steps[step];
 return <section><h2>Build-up 전후 단면</h2><p>같은 Core 윗면을 기준으로 한쪽 Build-up만 확대합니다. PCB 열은 HDI Blind via를 만드는 경로입니다.</p><div className="choices">{course.steps.map(([name],i)=><button key={name} aria-pressed={i===step} onClick={()=>setStep(i)}>{name}</button>)}</div><p>{data[1]}</p>{["pcb","fcbga"].map((route,i)=><div key={route}><h3>{i?"FC-BGA · Film SAP":"HDI PCB · RCC"}</h3><div className="study-pair">{["Before","After"].map((caption,k)=><figure key={caption}><figcaption>{caption}</figcaption><Drawing id={'M1-'+route+'-'+(step+k)}/></figure>)}</div><p>{data[i+2]}</p></div>)}</section>
}
const coupons=["Post-desmear witness","Post-seed witness","Finished daisy chain"];
const sites=["Target pad floor","Wall–floor transition","Board 외관"];
const tests=["Serial section + SEM / 표면 성분 분석","다중 단면 SEM / Cu coverage","상온 Continuity"];
function Investigation(){
 const [coupon,c]=useState(""),[site,s]=useState(""),[test,t]=useState(""),[reason,r]=useState("");
 const residue=coupon===coupons[0]&&site===sites[0]&&test===tests[0],seed=coupon===coupons[1]&&site===sites[1]&&test===tests[1];
 return <section><h2>Electrical Open · 다음 Coupon 선택</h2><p>Educational Example · 완성품 Daisy chain이 Open이다. 같은 Panel 위치의 인접 Witness를 사용하고 Resin lot, Laser 조건, Via 형상과 Pad finish를 고정한다.</p><div className="choices"><Select label="Coupon" options={coupons} value={coupon} onChange={c}/><Select label="검사 위치" options={sites} value={site} onChange={s}/><Select label="시험" options={tests} value={test} onChange={t}/></div>
 <p role="status">{!coupon||!site||!test?"구별하려는 가설에 맞춰 세 항목을 선택하세요.":residue?"Seed 전 Floor를 조사합니다. 대조 시편과 여러 절단면에서 유기막이 검출 한계 이하라면 관찰한 Floor의 잔류 가설이 약해집니다. 다음 Post-seed coupon에서 Corner coverage를 확인하세요.":seed?"도금 전 Corner에서 Seed의 국부 단절을 조사합니다. 여러 깊이와 방위에서 Cu가 연속이면 관찰 영역의 Seed 단절 가설이 약해집니다. Floor 아래의 잔류물은 Post-desmear coupon으로 확인하세요.":coupon===coupons[2]?"완성품 전기 시험은 Open을 재현할 수 있습니다. 원인 분리에는 두 가설이 서로 다른 흔적을 남기는 공정 직후 Coupon이 필요합니다.":"선택한 Witness에서 그 증거가 이미 형성되었는지, 검사 위치와 시험이 해당 증거를 직접 볼 수 있는지 확인하세요."}</p>
 <label>어떤 관찰이 가설을 약화시키며, 어디까지 배제할 수 있습니까?<textarea value={reason} onChange={e=>r(e.target.value)} rows={3}/></label><details><summary>판독 기준과 초기 미검출 한계</summary><p>조명 각도를 바꿔도 어두운 띠가 남는지 확인하고, 연마 중 Cu 끌림과 비중심 절단을 배제하도록 직교·연속 단면과 정상 Coupon을 비교한다. SEM 명암만으로 Resin을 식별하기 어렵다. 표면 분석은 세정·취급 Blank와 비교한다. 정상 Witness 한 개로 불량 Via 전체를 배제할 수 없다. 상온 통전한 약한 계면은 열 이력 중 간헐 Open이 될 수 있어 Daisy chain의 열 이력 중 저항을 추적한다.</p></details></section>
}
function Atlas(){
 const masters=library.assets.filter(a=>["A001","A002","A003","B002","B003","B004"].includes(a.assetId));
 const [id,set]=useState("A001-01");const master=masters.find(a=>a.states.some(s=>s.stateId===id))!;
 const state=master.states.find(s=>s.stateId===id)!;
 return <details><summary>V0 원본 State와 근거 보기</summary><Select label="V0 State" options={masters.flatMap(a=>a.states.map(s=>s.stateId))} value={id} onChange={v=>v&&set(v)}/><img className="section-img" alt={state.title} src={url(originals["../../visual-library/v0/"+state.svgPath])}/><p>{state.title} · v{master.version} · {master.description}</p></details>
}
export function BuildUp(){
 const [blind,set]=useState(false);
 return <article className="m1"><Head kicker="M1 · PACKAGE ARCHITECTURE" title="PCB/HDI 및 FC-BGA Build-up" desc="Die에서 Board까지 기판 경계를 찾고, Via의 접속층과 Open 검사 위치를 선택합니다."/><section><h2>Assembly와 Via 접속층</h2><div className="study-pair"><div><Drawing id="M1-assembly"/><p>Die bump → FC-BGA → BGA ball → PCB. 두 확대 단면은 기판별 Via 예시이며 서로 다른 Net일 수 있습니다.</p><div className="choices">{["PCB · PTH","FC-BGA · Blind microvia"].map((v,i)=><button key={v} aria-pressed={blind===!!i} onClick={()=>set(!!i)}>{v}</button>)}</div></div><div><Endpoint key={String(blind)} blind={blind}/></div></div></section><ProcessStudy/><Investigation/><Atlas/><h2>Reference</h2><p>2025 교재 인쇄 pp. 19–27 · 2009 교재 Ch. 7 §§7.1.1, 7.3, 7.3.4 및 Ch. 8 §8.1.1. 도면은 공개 원리를 적용한 비축척 교육 예시입니다.</p>{course.sources.map(([name,href,scope])=><p key={href}>{scope} <a href={href}>{name}</a></p>)}</article>
}
