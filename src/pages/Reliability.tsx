import {Seminar,DeepLink} from './Seminar'
import {useState,type ReactNode} from 'react'
import {title,subject,sources,supports,moisture,pair,plans,protocol,terms,outcomes} from '../../content/book/reliability'
import {Contact,Expansion,Interface} from '../../illustrations/reliability/Frames'
import {barStress,free} from '../models/reliability'
import './reliability.css'

function Switch({labels,selected,set}:{labels:string[],selected:number,set:(i:number)=>void}){
  return <div className="rl-switch">{labels.map((v,i)=><button key={v} aria-pressed={selected===i} onClick={()=>set(i)}>{v}</button>)}</div>
}
function Canvas({children}:{children:ReactNode}){
  const [zoom,set]=useState(false)
  return <div className="rl-canvas"><div tabIndex={zoom?0:undefined} className={zoom?'rl-wide':''}>{children}</div>
    <button className="rl-link" aria-pressed={zoom} onClick={()=>set(!zoom)}>{zoom?'− 기본 배율':'+ 도면 확대'}</button></div>
}
function Sequence({kind}:{kind:'contact'|'moisture'}){
  const [step,set]=useState(0)
  const first=kind==='contact',items=first?supports:moisture
  return <figure className="rl-sequence">
    <Canvas>{first?<Contact stage={step}/>:<Interface stage={step}/>}</Canvas>
    <figcaption><small>{first?'RL01 · PRE-CONTACT':'RL03 · POST-CURE'}　/　REV 1 · NTS</small>
      <Switch labels={items.map(x=>x[0])} selected={step} set={set}/>
      <p aria-live="polite">{items[step][1]}</p>
      <small>Educational Example · {first?'곡률과 간격은 과장한 가정이다.':'수분 노출 후 박리를 가정한 사례다.'}</small></figcaption>
  </figure>
}
function Slider({name,value,unit,min,max,set}:{name:string,value:number,unit:string,min:number,max:number,set:(v:number)=>void}){
  return <label className="rl-range"><span>{name}<b>{value} {unit}</b></span>
    <input type="range" min={min} max={max} value={value} onChange={e=>set(+e.target.value)}/></label>
}
function Thermal(){
  const [temp,setTemp]=useState(100),[length,setLength]=useState(10)
  const result=free(pair,20,temp,length)!
  return <figure className="rl-sequence rl-exp">
    <div><Canvas><Expansion pair={pair} t={temp} mm={length}/></Canvas><small>RL02 · REV 1　/　Engineering Estimation<br/>두 자유 시편의 공통 기준 온도는 20 °C다. 길이에 따라 세로축 범위가 바뀐다.</small></div>
    <figcaption>
      <small>수지 − Glass　/　자유 길이 차이</small>
      <output aria-live="polite">{result.um.toFixed(2)} µm</output>
      <Slider name="시편 온도" value={temp} min={20} max={140} unit="°C" set={setTemp}/>
      <Slider name="기준 길이" value={length} min={1} max={30} unit="mm" set={setLength}/>
      <p>Tg 이하에서 {(result.below*length/1000).toFixed(3)} µm, Tg 이상에서 {(result.above*length/1000).toFixed(3)} µm가 누적됩니다.</p>
      <button className="rl-link" onClick={()=>{setTemp(100);setLength(10)}}>기본값 복원</button>
    </figcaption>
  </figure>
}
function Restraint(){
  const [gpa,setE]=useState(3),[blocked,setB]=useState(50)
  return <div className="rl-bar">
    <div><h3>같은 열변형을 얼마나 막았을까?</h3>
      <p>별도의 가상 막대가 자유롭게 늘어나면 변형률은 +1,000 µm/m이다. 이 중 절반만 늘어나게 잡으면 기계적 변형률은 −500 µm/m이다. 그때 축방향 응력은 어떻게 될까?</p>
      <small>Educational Example · 균일한 1축 선형탄성 막대. σ = −E × 0.001 × 구속률. 구속률은 자유 신장의 억제 비율이다. 위 제품의 물성이나 접합부 응력으로 해석하지 않는다.</small></div>
    <div><Slider name="가상 인장 탄성률" min={1} max={10} value={gpa} set={setE} unit="GPa"/>
      <Slider name="구속률" min={0} max={100} value={blocked} set={setB} unit="%"/>
      <output>{barStress(gpa,blocked/100)!.toFixed(2)} MPa</output><small>{blocked?'음수는 압축이다.':'자유 팽창 상태에서는 축응력이 없다.'}</small></div>
  </div>
}
function Outcomes(){
  const [i,pick]=useState(0)
  return <div className="rl-result">
    <h3>같은 지지 시험에서 결과가 달라진다면</h3>
    <Switch labels={outcomes.map(x=>x[0])} selected={i} set={pick}/>
    <p>{outcomes[i][1]}</p><p aria-live="polite"><b>판독　</b>{outcomes[i][2]}</p>
    <small>Educational Example · 가상 Glass Coupon 두 군의 관찰 예시다. 상대 Gap은 접합 직전 B2 대비 A3의 간격 차이다. 동일한 검사 시간과 단절 정의를 가정했다. 길이 계산기와 무관하며 통계적 유의성은 미확인이다.</small>
  </div>
}
function Experiment(){
  const [index,choose]=useState(0)
  const plan=plans[index]
  const rows=[['검증할 가설',plan.hypothesis],['A / B 배정',plan.split],['고정할 조건',plan.fixed],['관찰할 응답',plan.response],['가설을 약화하는 결과',plan.refute],['해석을 보류할 조건',plan.confound],['반복과 판정',protocol]]
  const text=['APEL · M5 / '+plan.label+' 비교 시험','Research Hypothesis · 가상 Glass Interposer, 사전 설계안',...rows.map(([a,b])=>a+'\n'+b),'시험 전 기입할 항목\n시편 ID / Lot / 독립 표본 수 / 시간·온도·습도 / 측정 불확도 / Open 판정 기준 / 중단 조건 / 담당자'].join('\n\n')
  return <><div className="rl-doe"><Switch labels={plans.map(p=>p.label)} selected={index} set={choose}/>
    <dl>{rows.map(([a,b])=><div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
    <a download={'APEL_M5_'+['support','moisture','cycling'][index]+'.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent('\uFEFF'+text)}>선택한 시험 계획 저장 ↓</a></div>{index===0&&<Outcomes/>}</>
}
function Part({num,name,children}:{num:string,name:string,children:ReactNode}){
  return <section className="rl-part" id={'rl'+num}><h2><span>{num}</span>{name}</h2>{children}</section>
}
export function Reliability(){
  return <main className="reliability">
    <div className="chapter-index"><a href="#contents">전체 목차</a><nav aria-label="장 바로가기">{[1,2,3,4,5,6,7,8,9,10].map(n=><a key={n} href={'#chapter/'+n} aria-current={n===7?'page':undefined}>{String(n).padStart(2,'0')}</a>)}</nav></div>
    <header className="rl-intro"><span className="book-overline">제 7 장　/　{subject}</span><h1>{title}</h1>
      <p>6장의 Glass Interposer에서 외곽 A3의 저항만 가열 중에 튀었다. 상온에서는 다시 도통한다. 먼저 접합 순간의 간격을 살펴보고, 이미 접합된 계면이 열을 반복해서 받을 때 생기는 변화와 구별해 보자.</p>
      <nav>{['열간 Gap','CTE와 Tg','탄성률과 구속','흡습과 박리','시험 설계'].map((label,i)=><button key={label} onClick={()=>document.getElementById('rl0'+(i+1))?.scrollIntoView()}>{label} ↓</button>)}</nav>
    <DeepLink n={7}/></header>
    <Part num="01" name="평탄도를 측정했는데도 왜 접촉을 놓칠까?">
      <p>광학 정렬에서 한 렌즈의 면 형상만으로 두 렌즈 사이의 간격을 알 수 없듯, Glass 한 면의 Warpage만으로 Cap과 Land 사이의 Gap을 구할 수 없다. 아래 단면은 접합 직전이다. 회색 Solder cap과 갈색 Cu land의 가장 가까운 표면을 보자.</p>
      <Sequence kind="contact"/>
      <p>위쪽을 +z로 잡으면 해당 위치의 간격은 g = z<sub>Cap 하단</sub> − z<sub>Land 상단</sub>이다. 같은 시각, 같은 좌표계에서 구해야 한다. 두 면이 함께 10 µm 위로 움직인 가상 사례에서는 절대 높이가 모두 바뀌어도 간격 변화는 0이다.</p>
      <p>Shadow Moiré는 기준 격자와 그 그림자가 만드는 무늬로 보이는 표면의 면외 변위를 읽는다. 가열과 냉각에서 같은 온도를 다시 지날 때 형상을 비교해 보자. 차이가 남으면 열 지연, 재료의 시간 의존성, 지그 미끄럼을 분리해야 한다. Head가 가리는 접합부는 별도의 관찰용 Coupon과 기준 마크로 접근한다. [5]</p>
      <aside>가설의 순서를 지키자. 접합 직전의 틈은 초기 미접촉을 설명할 수 있다. 접합이 끝난 뒤의 간헐 Open을 설명하려면 같은 위치의 전기 기록과 절단면이 더 필요하다.</aside>
    </Part>
    <Part num="02" name="Tg를 지날 때 팽창 곡선의 기울기는 어떻게 달라질까?">
      <p>이제 접합을 마치고 Underfill을 경화했다고 가정하자. Glass와 수지를 따로 떼어 같은 길이로 만들고 가열하면 둘은 서로 다른 길이로 늘어난다. CTE는 이 자유 열변형률의 온도 기울기다. 전이점 양쪽의 기울기가 다르면 각 구간의 증가량을 따로 더한다.</p>
      <div className="rl-values"><div><small>Published Data　/　[1]</small><h3>BOROFLOAT® 33</h3><b>3.25 ppm/K</b><p>20–300 °C 구간 평균 · ISO 7991</p></div>
      <div><small>Published Data　/　[2]</small><h3>LOCTITE 3517M</h3><b>56 → 191 ppm/K</b><p>경화 수지 · Tg 전후. TMA 78 °C, DMTA 101 °C</p></div></div>
      <p>TMA는 가벼운 하중을 건 탐침의 변위로 치수 변화를 읽는다. DMTA는 주기적인 변형에 대한 응답을 측정한다. 저장 탄성률의 감소 시작점과 손실 피크는 서로 다를 수 있고, 주파수도 결과에 영향을 준다. 두 Tg를 평균하면 측정량의 의미를 잃는다. 여기서는 길이 변화를 다루므로 TMA의 78 °C를 기울기 전환점으로 가정한다. [2–3]</p>
      <Thermal/>
      <details><summary>계산을 직접 따라가기 · 20 → 100 °C</summary>
        <p>기준 길이 10 mm에서 20–78 °C 구간은 (56 − 3.25) × 58 = 3,059.5 µm/m, 78–100 °C 구간은 (191 − 3.25) × 22 = 4,130.5 µm/m다. 합계 7,190 µm/m에 0.010 m를 곱하면 71.90 µm가 된다.</p>
        <p>Engineering Estimation · 20–140 °C 및 1–30 mm는 교육용 조작 범위다. 두 시편의 온도가 균일하고 전이점에서 기울기가 즉시 바뀐다고 두었다. 실제 전이는 폭이 있고 개별 CTE 피팅 구간도 공개 표에서 확인되지 않는다. 이 두 제품을 조합한 패키지의 실측 결과로 해석할 수 없다.</p></details>
      <aside>71.90 µm는 자유 시편 사이의 면내 길이 차이다. 이를 그대로 A3의 수직 Gap이나 광결합 정렬 오차에 넣으면 변형의 방향과 구속 조건을 모두 놓친다.</aside>
    </Part>
    <Part num="03" name="변형을 억제하면 하중은 어디로 갈까?">
      <p>두 재료가 붙으면 계면에서 변위가 이어져야 한다. 자유 상태에서 더 길어지려는 쪽은 팽창을 억제당하고, 상대 재료는 함께 끌려간다. 이 힘이 두께 방향으로 비대칭이면 굽힘 모멘트가 생긴다. 같은 CTE 차이에서도 층 두께와 배치, 탄성률, 지지점이 달라지면 곡률이 달라진다. [4–5]</p>
      <Restraint/>
      <p>구속률을 0으로 내린 뒤 탄성률을 올려 보자. 막대가 자유롭게 늘어나면 더 단단해도 응력은 생기지 않는다. 반대로 형상을 고정하면 같은 기계적 변형률에서 탄성률이 큰 재료가 더 큰 응력을 받는다. 따라서 지그로 휨을 줄였을 때는 국부 접촉 하중도 함께 살펴야 한다.</p>
      <p>실제 Underfill은 가열 속도와 유지 시간에 따라 하중을 완화할 수 있다. TDS의 굽힘 탄성률 3.5 GPa는 ASTM D790의 대표값이다. 이를 전 온도에서의 인장 탄성률로 대입하면 열이력 효과를 놓친다. 모델에는 실제 경화 상태의 온도별 DMA 응답과 시간 의존 자료를 확보한다. [2–3]</p>
    </Part>
    <Part num="04" name="흡습 뒤 나타난 반사 신호를 어떻게 읽을까?">
      <p>경화된 수지에 수분이 들어오면 두 가지를 따로 봐야 한다. 팽윤은 계면에 작용하는 하중을 바꿀 수 있고, 수분은 계면이 균열에 저항하는 능력도 바꿀 수 있다. 두 효과가 겹치면 온도 이력만 맞춘 건조 시편과 결과가 달라진다. [6]</p>
      <Sequence kind="moisture"/>
      <p>SAM은 초음파를 보내고 돌아오는 신호를 시간별로 읽는다. 관심 계면에 해당하는 시간 구간인 Gate를 정한 뒤 같은 위치를 주사한다. 공기층처럼 음향 임피던스 차이가 큰 경계는 강한 반사를 만들 수 있다. 휨으로 도달 시간이 바뀌어 Gate에서 벗어나도 영상은 달라진다. [7]</p>
      <aside>먼저 기준 영상과 원시 A-scan의 도달 시간을 맞춘다. 그다음 반사 변화의 경계와 정상 대조점을 함께 절단한다. 계면이 벌어져도 금속 경로가 이어질 수 있으므로 도통은 독립적으로 측정한다.</aside>
    </Part>
    <Part num="05" name="어떤 결과가 나오면 가설을 내려놓을까?">
      <p>접합 전의 간격, 경화 후의 계면, 사용 중의 반복 손상을 한 시험에 모두 섞으면 원인을 가려내기 어렵다. 가장 먼저 확인할 가설을 고르고, 바꿀 조건과 그대로 둘 조건을 나누자. 아래 계획은 가상 Coupon용 초안이다. 고객 인증 조건은 제품별로 확인한다.</p>
      <Experiment/>
      <p>6장의 별도 CSV 예시에서는 A3의 열간 Gap이 B2보다 크지만 A1과는 구간이 겹친다. A1도 벌어지는데 저항은 안정적이다. A3에서만 낮은 Cap과 큰 Gap이 겹치는지부터 확인하자.</p>
      <a className="cp-link" href="#coupon">Coupon CSV 대조에서 A3와 A1 비교하기 →</a>
    </Part>
    <Seminar n={7} view={id=>document.getElementById(id)?.scrollIntoView()}/>
  <details><summary>Technical Glossary · 핵심 용어</summary>{terms.map(([name,body])=><p key={name}><b>{name}</b>　{body}</p>)}</details>
    <details className="rl-sources"><summary>강의 근거와 적용 한계 · {sources.length}건</summary>{sources.map(([name,body,url],i)=><p key={name}><a href={url} target="_blank" rel="noreferrer">[{i+1}] {name} ↗</a><br/>{body}</p>)}</details>
    <nav className="book-turn"><a href="#chapter/6">← 6장 · 접합과 검사</a><a href="#chapter/8">다음 장 · 불량 분석 →</a></nav>
  </main>
}
