import {free,type Pair} from '../../src/models/reliability'
const glass='#A7D5E1',cu='#C38C48',si='#517AA6',film='#8EB19A',tin='#A4ABB4',red='#C65353',ink='#15353c'
const font={fontFamily:'Arial, sans-serif',fontSize:14,fill:ink}
export function Contact({stage}:{stage:number}){
  // Centre-line section through a generic centre and edge, not the A1–C3 plan view.
  const sag=[34,6,18][stage], lift=stage===2?26:0
  const surface=(x:number)=>133+sag*((x-240)/180)**2
  const outline=(x1:number,x2:number,y:number)=>{
    const m=(x1+x2)/2
    return 'Q '+m+' '+(2*surface(m)-(surface(x1)+surface(x2))/2+y)+' '+x2+' '+(surface(x2)+y)
  }
  const strip=(a:number,b:number,y:number,h:number,color:string)=>
    <path d={'M '+a+' '+(surface(a)+y)+outline(a,b,y)+'v'+h+outline(b,a,y+h)+'Z'} fill={color}/>
  return <svg viewBox="0 0 480 278" {...font} role="img" data-frame="RL01">
    <title>RL01 · Die와 Glass의 접합 전 위치, 지지 단계 {stage+1}</title>
    <rect x="0" y="0" width="480" height="278" fill="#fff"/>
    <g transform={'translate(0 '+(-lift)+')'}>
      <rect x="60" y="33" width="360" height="19" fill="#737E8A"/>
      <text x="240" y="47" fill="white" textAnchor="middle">Bond head</text>
      <rect x="60" y="52" width="360" height="36" fill={si}/>
      <text x="240" y="75" textAnchor="middle" fill="white">Silicon die</text>
      {[90,165,240,315,390].map(x=><g key={x}>
        <rect x={x-16} y="88" width="32" height="5" fill="#737E8A"/>
        <rect x={x-11} y="93" width="22" height="20" fill={cu}/>
        <rect x={x-11} y="113" width="22" height="10" rx="2" fill={tin}/>
      </g>)}
    </g>
    <path d="M35 133H445" stroke="#78908c" strokeDasharray="4 4"/>
    {strip(50,430,0,44,glass)}
    {[90,165,240,315,390].map(x=><g key={x}>{strip(x-19,x+19,-7,7,cu)}</g>)}
    <text x="240" y="161" textAnchor="middle">Glass</text>
    {stage!==2&&[...(stage===1?[90,390]:[]),240].map(x=><path key={x} fill="#737E8A" d={'M'+x+' '+(surface(x)+44)+' L'+(x-17)+' 229 H'+(x+17)+' Z'}/>)}
    <path d="M55 230H425" stroke="#737E8A" strokeWidth="3"/>
    <path d={'M408 '+(123-lift)+'h12m-6 0V'+(surface(390)-7)+'m-6 0h12'} stroke={red} strokeWidth="2" fill="none"/>
    <text x="427" y="121" fill="#963633">Gap</text>
    <text x="240" y="256" textAnchor="middle">{['Centre support','Centre + edge supports','Released'][stage]}</text>
    {stage!==2&&<text x="390" y="26" textAnchor="middle" fill={ink}>A3</text>}
  </svg>
}
export function Expansion({pair,t,mm}:{pair:Pair,t:number,mm:number}){
  const x=(v:number)=>60+(v-20)*3.2
  const val=(v:number)=>free(pair,20,v,mm)!.um
  const ymax=Math.ceil(val(140)/5)*5
  const y=(v:number)=>212-159*val(v)/ymax
  return <svg viewBox="0 0 480 274" {...font} role="img" data-frame="RL02">
    <title>RL02 · 20 °C 기준 자유 팽창 길이 차이. 현재 {t} °C에서 {val(t).toFixed(2)} µm</title>
    <rect width="480" height="274" fill="#fff"/>
    <rect x={x(pair.tg)} y="53" width={x(140)-x(pair.tg)} height="159" fill="#faf1e5"/>
    {[0,0.5,1].map(f=><g key={f}>
      <path d={'M60 '+(212-f*159)+'H444'} stroke="#cddad5"/>
      <text x="51" y={217-f*159} textAnchor="end">{f*ymax}</text>
    </g>)}
    <path d="M60 53V212H444" stroke={ink} fill="none"/>
    <text x="20" y="26">ΔL (µm)</text><text x="444" y="26" textAnchor="end">Resin − Glass</text>
    {[20,50,78,110,140].map(v=><text key={v} x={x(v)} y="232" textAnchor="middle">{v}</text>)}
    <text x="252" y="258" textAnchor="middle">Temperature (°C)</text>
    <path d={'M'+x(pair.tg)+' 53V212'} stroke="#845622" strokeDasharray="4 3"/>
    <text x={x(pair.tg)-9} y="77" textAnchor="end" fill="#845622">Tg · TMA</text>
    <path d={'M60 212L'+x(pair.tg)+' '+y(pair.tg)+'L444 '+y(140)} stroke="#176a68" strokeWidth="3.5" fill="none"/>
    <path d={'M'+x(t)+' 212V'+y(t)} stroke={red} strokeDasharray="3 3"/>
    <circle cx={x(t)} cy={y(t)} r="6" fill={red} stroke="white" strokeWidth="1.5"/>
  </svg>
}
export function Interface({stage}:{stage:number}){
  return <svg viewBox="0 0 480 235" {...font} role="img" data-frame="RL03">
    <title>RL03 · 경화한 Underfill과 Glass의 계면, 이력 {stage+1}</title>
    <rect width="480" height="235" fill="white"/>
    <rect x="42" y="24" width="360" height="44" fill={si}/>
    <text x="222" y="51" textAnchor="middle" fill="white">Silicon die</text>
    <path d={'M42 68H402Q430 115 451 '+(stage===2?136:152)+(stage===2?' Q395 129 342 152':'')+'H42Z'} fill={film}/>
    <rect x="42" y="152" width="420" height="47" fill={glass}/>
    <text x="252" y="181" textAnchor="middle">Glass</text>
    {[83,300].map(x=><g key={x}>
      <rect x={x-23} y="68" width="46" height="6" fill="#737E8A"/>
      <rect x={x-18} y="74" width="36" height="44" fill={cu}/>
      <rect x={x-18} y="118" width="36" height="24" fill={tin}/>
      <rect x={x-28} y="142" width="56" height="10" fill={cu}/>
    </g>)}
    <text x="190" y="114" textAnchor="middle">Underfill</text>
    {stage>0&&[[333,86],[359,121],[378,99],[396,87],[407,125],[347,99],[385,115]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3.7" fill="#235880"/>)}
    {stage===2&&<><path d="M342 152Q395 129 451 136" fill="none" stroke={red} strokeWidth="2.5"/>
      <path d="M406 146L434 208H390" fill="none" stroke={red}/></>}
    <text x="240" y="222" textAnchor="middle">{['Cured reference','Moisture uptake · conceptual','Possible interfacial separation'][stage]}</text>
  </svg>
}
