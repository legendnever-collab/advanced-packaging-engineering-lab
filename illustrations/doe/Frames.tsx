import type {ReactNode} from 'react'
import {analyze,fmt,type Metric,type Run} from '../../src/models/doe'
const ink='#15353c',green='#146863',rust='#9f4a24',cu='#C38C48',glass='#A7D5E1',si='#517AA6',tin='#A4ABB4'
const label=(x:number,y:number,t:string,color=ink,size=14)=><text x={x} y={y} textAnchor="middle" fill={color} fontSize={size}>{t}</text>
const box=(x:number,y:number,w:number,h:number,color:string)=><rect x={x} y={y} width={w} height={h} fill={color}/>
function Canvas({id,name,children}:{id:string,name:string,children:ReactNode}){
 return <svg data-frame={id} viewBox="0 0 480 289" role="img" fontFamily="Arial, sans-serif" fill={ink}>
   <title>{name}</title>{box(0,0,480,289,'white')}{children}
 </svg>
}
export function Interaction({runs,metric}:{runs:Run[],metric:Metric}){
 const {cells,fx}=analyze(runs,metric)
 const max={opens:10,gap:3,section:100}[metric],y=(n:number)=>230-170*n/max
 return <Canvas id="DE01" name={metric+' · '+cells.map(c=>c.code+' '+fmt(c.mean)).join(', ')}>
  {label(92,23,{opens:'Events / 10 min',gap:'Gap (µm)',section:'Section sign (%)'}[metric])}
  <path d="M204 18h30" stroke={green} strokeWidth="3"/><circle cx="219" cy="18" r="5" fill={green}/>{label(272,23,'B−  N₂',green)}
  <path d="M330 18h30" stroke={rust} strokeWidth="3" strokeDasharray="6 4"/>{box(340,13,10,10,rust)}{label(397,23,'B+  Air',rust)}
  {[0,1,2,3,4,5].map(i=><g key={i}>
    <path d={'M56 '+y(max*i/5)+'H429'} stroke="#dde5df"/>
    {label(32,y(max*i/5)+5,String(max*i/5),'#4b6266',13)}
  </g>)}
  <path d="M56 60V230H429" stroke="#67827f" fill="none"/>
  {[0,2].map(i=>{
    const color=i?rust:green
    const a=cells[i].mean,b=cells[i+1].mean
    return <g key={i}>
      {fx&&a!==null&&b!==null&&<line x1="119" x2="363" y1={y(a)} y2={y(b)} stroke={color} strokeWidth="3" strokeDasharray={i?'8 5':undefined}/>}
      {[a,b].map((val,j)=>{
        const x=j?363:119
        return val===null?null:<g key={j}>
          {i?<rect x={x-5} y={y(val)-5} width="10" height="10" fill={color}/>:<circle cx={x} cy={y(val)} r="6" fill={color}/>}
          {label(x+(j?40:-34),y(val)+(i?-6:12),Number(val.toFixed(2)).toString(),color,14)}
        </g>
      })}
    </g>
  })}
  {label(119,261,'A−   Centre')}{label(363,261,'A+   Centre + edge')}
  {!fx&&label(240,285,'Incomplete records · contrasts withheld',rust,13)}
 </Canvas>
}
export function Layout({runs,lot}:{runs:Run[],lot:number}){
 const rows=runs.filter(r=>r.lot===lot)
 return <Canvas id="DE02" name={'Lot '+lot+' · randomized coupon order'}>
   {label(90,28,'LOT '+lot+'  /  8 coupons')}{label(375,28,'Run order →','#526a69')}
   {rows.map((r,i)=>{
     const x=12+i%4*116,y=44+Math.floor(i/4)*114
     return <g key={r.id}>
      {box(x,y,106,102,'#eff4f1')}{box(x,y,106,26,r.cell>=2?rust:green)}
      {label(x+53,y+18,'#'+r.order+'   '+r.id,'white',13)}
      {box(x+12,y+39,82,11,glass)}
      {(r.cell%2?[23,53,83]:[53]).map(t=><path key={t} d={'M'+(x+t)+' '+(y+50)+'l-8 13h16Z'} fill="#737E8A"/>)}
      {label(x+53,y+87,(r.cell%2?'A+':'A−')+'    '+(r.cell>=2?'B+':'B−'))}
     </g>
   })}
 </Canvas>
}
export function Package({path}:{path:number}){
 const colors=['#875721','#126d65','#b83936']
 return <Canvas id="DE03" name={'CPO · '+['Electrical','Optical','Thermal'][path]}>
  {box(28,167,368,48,glass)}
  {box(35,153,344,14,'#8EB19A')}
  {box(64,80,130,54,si)}{box(252,95,126,39,si)}
  {box(44,45,170,24,'#737E8A')}{box(64,69,130,11,'#c9cfd5')}
  {[82,115,149,175,269,301,340,365].map(x=><g key={x}>
    {box(x-7,134,14,11,cu)}{box(x-7,145,14,8,tin)}{box(x-9,153,18,9,cu)}
  </g>)}
  {box(175,155,94,6,cu)}{box(262,112,116,6,'#d5efd7')}
  {box(391,105,75,20,'#c6dce2')}{box(391,113,75,4,'#758fa8')}
  {label(129,112,'ASIC','white',17)}{label(316,88,'PIC')}{label(428,94,'Fiber')}
  {label(129,61,'Heat spreader','white',13)}{label(214,196,'Glass interposer')}
  {path===0&&<path d="M175 121V158H269V121" stroke={colors[0]} fill="none" strokeWidth="4"/>}
  {path===1&&<path d="M268 115H466" stroke={colors[1]} strokeWidth="4" strokeDasharray="9 3"/>}
  {path===2&&<path d="M129 97V17m-8 10 8-10 8 10" fill="none" stroke={colors[2]} strokeWidth="4"/>}
  {label(240,253,['Electrical · die to die','Optical · PIC to fiber','Thermal · ASIC to spreader'][path],colors[path],16)}
  {label(240,277,'Conceptual paths  /  NTS','#526a69',12)}
 </Canvas>
}
