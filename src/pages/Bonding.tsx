import {useState} from "react";
import course from "../../content/bonding.json";
import {Head} from "../Shared";

const sections=import.meta.glob("../../visual-library/v0/assets/D_bump_bonding/{D003,D005}/*-*.svg",{eager:true,query:"?raw",import:"default"}) as Record<string,string>;
function Diagram({index}:{index:number}){
 const [id,title]=course.stages[index];
 const path="../../visual-library/v0/assets/D_bump_bonding/"+id.split("-")[0]+"/"+id+".svg";
 return <figure><img className="section-img" alt={id+" "+title} src={"data:image/svg+xml,"+encodeURIComponent(sections[path])}/><figcaption>{id} · {title}</figcaption></figure>
}

function Diagnosis({index}:{index:number}){
 const [hypothesis,observation,result,weakens,supports]=course.cases[index];
 const [choices,setChoices]=useState(["","","",""]);
 const [submitted,submit]=useState(false);
 const fields=[...course.fields,["가설을 약화시키는 관찰",...(index===0?[weakens,supports]:[supports,weakens])]];
 const expected=[...course.fields.map(row=>row[index+1]),weakens];
 const mistakes=expected.map((answer,i)=>answer!==choices[i]?fields[i][0]:"").filter(Boolean);
 return <section><h3>{hypothesis} 가설</h3><p>{observation}</p><div className="choices">{fields.map(([label,...options],i)=><label key={label}>{label}<select aria-label={label} value={choices[i]} onChange={e=>{setChoices(choices.map((v,j)=>i===j?e.target.value:v));submit(false)}}><option value="">선택</option>{options.map(v=><option key={v}>{v}</option>)}</select></label>)}</div>
 <button disabled={choices.includes("")} onClick={()=>submit(true)}>검사 계획 확인</button>{submitted&&<p role="status">{mistakes.length?"다시 검토할 항목 · "+mistakes.join(", ")+". 위치가 대응되는 시편과 가설을 직접 측정하는 관찰을 짝지으세요.":"모의 관찰 · "+result+" 이 결과는 해당 가설을 약화시킨다. Witness 대표성 또는 단일 절단면의 표본 한계는 남는다."}</p>}</section>
}

export function Bonding({id}:{id:string}){
 const [step,setStep]=useState(0),[exercise,setExercise]=useState(0);
 const joint=id==="joint";
 return <article className="m1"><Head kicker="M4 · BUMP AND BONDING" title="Cu Pillar 형성과 접합 Open 진단" desc={joint?"Interposer–Substrate joint에서 진입했습니다. 실제 하부 접합의 범프 형식은 제품별 확인이 필요합니다.":"Die attach에서 Cu pillar와 Solder cap의 형성 및 접합을 추적합니다."}/>
 <section><h2>공정 전후 단면</h2><p>Educational Example · D003은 Bond pad, D005는 Receiving pad를 기준으로 전후 상태를 비교한다. 두 공정군 사이에서 시점을 조립 방향으로 전환한다.</p><label>공정 단계<select aria-label="공정 단계" value={step} onChange={e=>setStep(Number(e.target.value))}>{course.stages.map(([key,title],i)=><option key={key} value={i}>{title}</option>)}</select></label>
 <div className="study-pair">{step>0&&step!==7&&<Diagram index={step-1}/>}<Diagram index={step}/></div><p>{course.stages[step][2]}</p><button disabled={!step} onClick={()=>setStep(step-1)}>이전 단계</button> <button disabled={step===10} onClick={()=>setStep(step+1)}>다음 단계</button></section>
 <section><h2>Open 원인 분리</h2><p>동일한 전기 불량에서 높이와 계면 가설을 각각 시험한다. 시편과 절단 방향을 정한 뒤 어떤 관찰이 가설을 약화시키는지 선택한다.</p>{course.cases.map(([label],i)=><button key={label} aria-pressed={exercise===i} onClick={()=>setExercise(i)}>{label}</button>)}<Diagnosis key={exercise} index={exercise}/></section>
 <details><summary>공개 근거와 적용 한계</summary><p>공개 공정 자료는 Cu·선택적 Ni·Solder cap 도금 순서와 Seed 제거를 뒷받침한다. D003/D005는 비축척 교육 도식이다. Open 사례와 모의 관찰은 Educational Example이며 압력·온도 Recipe는 제품별 검증 대상이다.</p><a href="https://imapsource.org/article/67190-copper-nickel-and-lead-free-solder-electroplating-solutions-for-pillar-and-micro-pillar-capping-applications.pdf">IMAPS · Cu pillar-cap plating flow</a> · <a href="https://imapsource.org/api/v1/articles/67205-thermal-modeling-approach-for-enhancing-tcncp-process-for-manufacturing-fine-pitch-copper-pillar-flip-chip-packages.pdf">Amkor · TCNCP 열 모델 사례</a></details>
 <p><a href="#interposer/A005">M3 Glass interposer</a> · <a href="#rdl/N1">M2 RDL 도금</a></p></article>
}
