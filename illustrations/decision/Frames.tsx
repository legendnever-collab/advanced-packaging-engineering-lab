import c from '../MATERIAL_PALETTE.json'
import type {ReactNode} from 'react'
const navy='#15353c',teal='#006f69',rust='#a53b20'
const box=(x:number,y:number,w:number,h:number,fill:string)=><rect x={x} y={y} width={w} height={h} fill={fill}/>
const text=(x:number,y:number,s:string,fill=navy,size=15)=><text x={x} y={y} fill={fill} textAnchor="middle" fontSize={size}>{s}</text>
function Frame({id,name,children,h}:{id:string,name:string,children:ReactNode,h:number}){
 return <svg role="img" aria-label={name} data-frame={id} viewBox={'0 0 760 '+h} fontFamily="Arial,sans-serif">
 <title>{name}</title>{box(0,0,760,h,'#fff')}{children}</svg>
}
function bump(x:number){
 return <g key={x}>{box(x-6,173,12,9,c.cu)}{box(x-6,182,12,8,c.solder)}{box(x-9,190,18,5,c.cu)}</g>
}
export function Stack({stack,path}:{stack:boolean,path:number}){
 const signal=path===0,hot=path===1,mech=path===2,light=path===3
 const title=['Compute to I/O and HBM','Heat flow toward lid','Outer joint displacement','PIC to fiber'][path]
 return <Frame id={stack?'DR02':'DR01'} h={316} name={(stack?'3D':'2.5D')+' / '+title}>
  {text(85,28,stack?'B   /   3D logic':'A   /   2.5D',navy,18)}
  {text(528,28,title,[rust,rust,'#74478f',teal][path],17)}
  {box(22,209,612,37,c.glass)}{box(22,190,612,19,c.diel)}
  {[49,192,610].map(x=><g key={x}>{box(x-5,202,10,44,c.cu)}{box(x-9,246,18,5,c.cu)}{box(x-8,251,16,10,c.solder)}</g>)}
  {box(22,261,612,22,c.core)}{text(327,277,'Package substrate','white',14)}
  {text(402,234,'Glass interposer')}<path d="M54 229H91 M634 200H643" stroke={navy} fill="none"/><text x="96" y="234" fill={navy} fontSize="15">TGV</text>{text(671,205,'Cu RDL')}
  {box(35,144,132,29,c.si)}{text(100,164,'HBM base','white')}
  {[0,1,2,3].map(i=><g key={i}>{box(35,68+i*19,132,16,c.si)}{box(42,84+i*19,118,3,c.solder)}</g>)}
  {[55,145].map(x=><g key={x}>{box(x-3,70,6,74,c.cu)}</g>)}
  {text(100,58,'HBM · TSV')}{text(100,118,'DRAM','white',13)}
  {[55,100,145,230,275,320,548,596].map(bump)}
  {box(207,stack?122:95,136,stack?51:78,c.si)}
  {!stack&&text(275,151,'I/O','white',17)}
  {stack?<g>
   {box(207,68,136,49,c.si)}{box(207,117,136,5,'#ded0b4')}
   {[230,275,320].map(x=><g key={x}>{box(x-5,117,10,5,c.cu)}{box(x-3,122,6,51,c.cu)}</g>)}
   {text(297,150,'I/O','white',17)}
   {text(275,97,'Compute','white',17)}
   <path d="M340 119H365L377 105H472" stroke={navy} fill="none"/>{text(426,96,'Hybrid bond')}
   {text(420,158,'I/O TSV')}<path d="M383 154H351L320 138" stroke={navy} fill="none"/>
  </g>:<g>{box(370,95,117,78,c.si)}{text(429,139,'Compute','white',17)}{[393,430,465].map(bump)}</g>}
  {box(198,stack?39:66,stack?154:299,21,c.bar)}
  {box(207,stack?60:87,136,8,'#c7cdd2')}{!stack&&box(370,87,117,8,'#c7cdd2')}
  {text(stack?275:347,stack?54:81,'Lid + TIM','white',14)}
  {box(518,127,109,46,c.si)}{box(532,156,95,5,'#ccedcd')}{text(572,147,'OE · PIC','white')}
  {box(652,144,93,29,'#cce1e5')}{box(652,156,93,5,'#718ba5')}{text(698,133,'FAU')}
  {box(145,191,85,4,c.cu)}{!stack&&box(320,191,73,4,c.cu)}{box(275,199,273,4,c.cu)}{box(273,193,4,10,c.cu)}{box(546,193,4,10,c.cu)}
  {signal&&<g fill="none" stroke="#842c10" strokeWidth="4">
   <path d="M145 169V193H230V162"/><path d={stack?'M230 100V131':'M320 162V193H393V162'}/>
  </g>}
  {hot&&<g stroke="#ac301e" fill="none" strokeWidth="5">{(stack?[241]:[311,476]).map(x=><path key={x} d={'M'+x+' 156V'+(stack?14:39)+'m-9 11 9-11 9 11'}/>)}</g>}
  {mech&&<g stroke="#74478f" fill="none" strokeWidth="3"><circle cx="320" cy="184" r="21"/><path d="M344 172h17m-17 23h17m-8 -23v23M353 172l-5 6m5-6 5 6m-5 17-5-6m5 6 5-6"/></g>}
  {light&&<g stroke={teal} fill="none" strokeWidth="4"><path d="M532 158.5H738m-10-7 10 7-10 7"/><circle cx="639" cy="158.5" r="22"/></g>}
  {text(380,306,'NTS    /    '+['Two signal segments · controller logic omitted','Upward heat paths only','Local gauge · normal to interface','Optical axis · nominal alignment'][path],'#45615f',14)}
 </Frame>
}
export function Modes({delta,w}:{delta:number|null,w:number}){
 const y=delta===null?111:111-10*delta
 return <Frame id="DR03" name="Mode centres in the transverse plane" h={222}>
  <path d="M40 111H356 M198 12V210" stroke="#a6b7b6" strokeDasharray="5 5"/>
  <circle cx="198" cy="111" r={10*w} fill="#176a68" fillOpacity=".14" stroke={teal} strokeWidth="2"/>
  <circle cx="198" cy="111" r="4" fill={teal}/>
  {delta!==null&&<g><circle cx="198" cy={y} r={10*w} fill="#c38c48" fillOpacity=".15" stroke={rust} strokeDasharray="7 4" strokeWidth="2"/><circle cx="198" cy={y} r="3" fill={rust}/></g>}
  {text(64,31,'+z ↑')}{text(541,48,'Transverse plane',navy,20)}
  {text(541,85,'FAU reference  /  w = '+w.toFixed(1)+' µm',teal,18)}
  {text(541,121,delta===null?'PIC offset unknown':'PIC offset  /  '+delta.toFixed(1)+' µm',rust,18)}
  {text(541,163,'1/e² intensity contours',navy,16)}
  {text(541,190,'Equal Gaussian modes · no tilt','#486360',15)}
 </Frame>
}
