import type {ReactNode} from 'react'
import palette from '../MATERIAL_PALETTE.json'
import {readings,type Machine} from '../../src/models/equipment'

const ink='#163d43', steel='#647886', light='#dee7e8', accent='#a24527', teal='#086c62'
const box=(x:number,y:number,w:number,h:number,fill:string)=> <rect x={x} y={y} width={w} height={h} fill={fill}/>
const label=(x:number,y:number,value:string,size=15,color=ink)=> <text x={x} y={y} textAnchor="middle" fontSize={size} fill={color}>{value}</text>
const line=(d:string,color=ink,width=2,dash?:string)=> <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash}/>
function Sputter({v}:{v:number}){
  const tangent=Math.tan(v*Math.PI/180)
  const visible=Math.min(160,64/tangent)
  return <>
    {box(32,68,251,174,light)}{box(42,80,231,150,'#f5f7f7')}{box(66,81,182,11,palette.cu)}{label(157,69,'Target · Cu')}
    {label(152,130,'Ar plasma',16,teal)}
    {[0,1,2,3].map(i=><g key={i}>{line('M'+(70+i*40)+' 145l'+(tangent*39)+' 46',accent,2)}</g>)}
    {box(70,196,171,12,palette.glass)}{box(62,208,187,12,steel)}{label(156,265,'Substrate chuck')}
    {box(356,90,78,160,palette.glass)}{box(498,90,78,160,palette.glass)}
    {box(356,87,78,3,palette.cu)}{box(498,87,78,3,palette.cu)}
    {box(494,90,4,visible,palette.cu)}
    {[.20,.50,.85].map(fraction=>{
      const depth=fraction*visible
      return <g key={fraction}>{line('M'+(498-tangent*(depth+18))+' 72L498 '+(90+depth),accent,2)}</g>
    })}
    {line('M434 267v7m0-3h64m0-4v7',ink)}
    {label(467,295,'W = 40 µm')}{label(537,180,'Glass')}{label(398,66,'Flux '+v+'°',15,accent)}
  </>
}
function Plating({v}:{v:number}){
  const [centre,edge]=readings('plating',v)
  return <>
    {box(36,90,244,143,light)}{box(44,99,228,124,'#cde4e6')}
    {box(62,115,15,88,palette.cu)}{box(235,115,10,88,palette.glass)}{box(231,115,4,88,palette.cu)}
    {line('M69 115V73h59m59 0h52v42')}{box(128,58,59,31,ink)}{label(157,79,'+  DC  −',14,'white')}
    {label(146,146,'Electrolyte')}{line('M96 172h106m-9-6 9 6-9 6',teal)}
    {label(72,254,'Anode (+)')}{label(234,254,'Seed (−)')}
    {box(361,212,246,24,palette.glass)}{box(361,208,246,4,palette.cu)}
    {[{x:414,h:centre.value},{x:550,h:edge.value}].map(({x,h})=><g key={x}>
      {box(x-39,127,18,81,palette.pr)}{box(x+21,127,18,81,palette.pr)}
      {box(x-21,208-22*h,42,22*h,palette.cu)}{label(x,113,h.toFixed(2)+' µm')}
    </g>)}
    {label(414,263,'Centre')}{label(550,263,'Edge')}{label(484,293,'Equal exposed areas')}
  </>
}
function Exposure({v}:{v:number}){
  const [,focus]=readings('exposure',v)
  const aperture=26+100*v
  const band=focus.value*5
  return <>
    {box(64,64,190,13,steel)}{label(160,54,'Reticle')}
    {line('M157 79v157',teal,1,'4 4')}
    <ellipse cx={157} cy={139} rx={aperture} ry="12" fill={palette.glass} stroke={teal}/>
    {line('M'+(157-aperture)+' 140L157 213L'+(157+aperture)+' 140',teal,3)}
    {box(55,213,203,9,palette.pr)}{box(55,222,203,14,palette.glass)}{label(157,264,'Projection lens + resist')}
    {box(366,176-band,255,2*band,'#d8ece3')}
    {line('M366 176H621',teal,2,'6 4')}
    {line('M373 176Q485 176 592 166',palette.pr,5)}
    {label(484,96,'Focus window ±'+focus.value.toFixed(2)+' µm',15,teal)}
    {label(488,225,'Edge defocus +2 µm')}{label(488,254,'Height scale exaggerated')}
    {line('M589 167l12-23',accent)}{label(590,135,'Edge')}
  </>
}
function Cmp({v}:{v:number}){
  const [dish,erosion]=readings('cmp',v)
  const ground=163,local=ground+0.8*erosion.value,copper=local+0.8*dish.value
  return <>
    {box(128,60,62,35,steel)}{box(88,95,143,48,light)}{label(159,124,'Carrier')}
    {box(91,143,137,10,palette.si)}{box(91,153,137,4,palette.cu)}
    {box(40,157,237,15,palette.uf)}{box(40,172,237,43,steel)}
    {label(159,199,'Platen',16,'white')}
    {line('M51 101h22l12 38',teal,3)}{label(60,89,'Slurry')}
    {label(159,254,'Pad / sample interface')}
    {box(350,ground,270,242-ground,palette.diel)}
    {box(425,ground,149,local-ground,'white')}
    {box(455,local,82,242-local,palette.cu)}
    <path d={'M455 '+local+' Q496 '+(2*copper-local)+' 537 '+local+'Z'} fill="white"/>
    {line('M350 '+ground+'H620',steel,1.5,'5 4')}
    {line('M425 '+local+'H574',teal,1.5,'4 3')}
    {label(379,143,'Field')}{label(497,121,'Cu land')}{line('M497 130v22',accent)}
    {label(486,270,'Field → local dielectric → Cu')}
  </>
}
function Bonding({v}:{v:number}){
  const [tilt,gap]=readings('bonding',v)
  // Right-hand drawing shows the ideal geometry at first contact.
  const uplift=tilt.value*7
  return <>
    {box(130,63,56,29,steel)}{box(83,92,151,37,light)}{label(158,116,'Load cell')}
    {box(93,129,130,32,steel)}{label(158,151,'Heated head',14,'white')}
    {box(105,161,106,19,palette.si)}
    {[113,150,191].map(x=><g key={x}>{box(x,180,10,9,palette.cu)}{box(x,189,10,5,palette.solder)}</g>)}
    {box(63,197,195,15,palette.glass)}{box(53,212,214,22,steel)}{label(160,260,'Heated stage')}
    <g transform={'matrix(1 '+(-uplift/166)+' 0 1 0 '+(385*uplift/166)+')'}>
      {box(370,153,197,26,palette.si)}
      {[385,468,551].map(x=><g key={x}>{box(x-6,179,12,13,palette.cu)}{box(x-6,192,12,7,palette.solder)}</g>)}
    </g>
    {[385,468,551].map(x=><g key={x}>{box(x-10,199,20,5,palette.cu)}</g>)}
    {box(356,204,237,22,palette.glass)}
    {label(478,87,'At first contact')}{label(479,255,'Span 8 mm · tilt exaggerated')}
    {label(480,286,'After approach: gap '+gap.value.toFixed(2)+' µm',14,accent)}
  </>
}
const diagrams = {sputter:Sputter,plating:Plating,exposure:Exposure,cmp:Cmp,bonding:Bonding}
export function EquipmentFrame({kind,value,id}:{kind:Machine,value:number,id:string}){
  const Drawing=diagrams[kind]
  const drawing:ReactNode=<Drawing v={value}/>
  const name=id+' / '+kind+' / '+value
  return <svg viewBox="0 0 650 312" xmlns="http://www.w3.org/2000/svg" fontFamily="Arial, sans-serif" data-asset-id={id} aria-label={name} role="img">
    <title>{name}</title>{box(0,0,650,312,'white')}{box(0,0,321,312,'#f1f5f3')}
    {label(157,32,'Equipment section',16,ink)}{label(483,32,'Sample detail',16,ink)}{drawing}
  </svg>
}
