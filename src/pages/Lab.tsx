import {useState} from "react";
import {Head,Refs} from "../Shared";
import {mismatch} from "../models/thermal";
import model from "../../content/thermal.json";
const defaults=model.inputs.map(row=>String(row[2]));
const format=(n:number)=>n.toLocaleString("ko-KR",{maximumSignificantDigits:6});
export function Lab(){
 const [values,set]=useState(defaults);
 const v=values.map(s=>s.trim()===""?NaN:Number(s));
 const result=mismatch(v[0],v[1],v[2],v[3]);
 return <><Head kicker="VIRTUAL PROCESS LAB" title="Cu–Glass 열팽창 차이" desc="온도와 기준 길이를 바꾸며 두 자유 시편의 열변형률과 길이 변화량을 비교합니다."/>
 <div className="pair"><section className="panel"><div className="sectionhead"><h2>Model inputs</h2><button onClick={()=>set([...defaults])}>예시값 복원</button></div><p>초기값은 Educational Example입니다. 대상 소재의 온도 구간에 맞는 평균 CTE로 바꿀 수 있습니다.</p>
 {model.inputs.map(([label,unit],i)=><label className="field" key={label}>{label}<span><input aria-label={String(label)} type="number" step="any" value={values[i]} onChange={e=>set(values.map((s,j)=>i===j?e.target.value:s))}/><small>{unit}</small></span></label>)}</section>
 <section className="panel results" aria-live="polite"><div className="kicker">FREE EXPANSION MODEL</div><h2>계산 결과</h2>{result?<><p>자유 열변형률 차이 · Cu − Glass</p><strong data-result="strain">{format(result.strain)} <small>µε</small></strong><p>자유 길이 변화량 차이</p><strong data-result="length">{format(result.length)} <small>µm</small></strong><p>{result.length===0?"두 시편의 길이 변화량이 같습니다.":result.length>0?"Cu의 길이 변화량이 더 큽니다.":"Cu의 길이 변화량이 더 작습니다."}</p></>:<p role="alert">유한한 숫자와 0보다 큰 기준 길이를 입력하세요.</p>}</section></div>
 <section className="panel"><h2>계산식과 적용 범위</h2><p className="equation">Δε = (αCu − αGlass) ΔT<br/>ΔL = L₀ Δε</p><p>CTE를 ppm/K로 입력하면 Δε의 수치는 µε입니다. L₀(mm)와 Δε(µε)를 곱해 1,000으로 나누면 ΔL(µm)입니다.</p><p>{model.scope}</p><a href="#failure/fail-crack" className="textlink">Glass crack 사례 →</a></section><a className="textlink" href="#chapter/9">9장 · 2×2 지지 조건과 표면 이력 실험 →</a><Refs ids={[model.formulaRef,"ref-ectc"]}/></>
}
