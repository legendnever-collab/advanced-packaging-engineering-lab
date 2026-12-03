import {inspect,type Setting} from '../../src/models/inspection'
const ink='#15353c',cu='#C38C48',glass='#A7D5E1',si='#517AA6',film='#8EB19A',tin='#A4ABB4',red='#AE393B',teal='#176A68'
const label=(x:number,y:number,t:string,color=ink)=><text x={x} y={y} textAnchor="middle" fill={color}>{t}</text>
const box=(x:number,y:number,w:number,h:number,color:string)=><rect x={x} y={y} width={w} height={h} fill={color}/>
export function Frame({s,mode}:{s:Setting,mode:number}){
  const v=inspect(s), {dx,target,surface,back,along,pad,width}=v
  const dot=(x:number,y:number,k:number,outline=false)=>v.flaw&&<ellipse cx={x+v.x*k} cy={y+v.y*k} rx={v.rx*k} ry={v.ry*k} fill={outline?'none':red} stroke={red} strokeDasharray={outline?'4 3':undefined} strokeWidth="2"/>
  const time=(t:number)=>30+t*2.45
  const signal=(t:number)=>[[surface,0.7],[target,v.flaw?0.88:0.24],[back,0.42]].reduce((n,[c,a])=>n+a*Math.exp(-(((t-c)/3)**2)),0)
  const horizontal=s.cut==='X',p=108+s.offset*5,y=132+s.offset*5
  return <svg data-frame={'FA0'+(mode+1)} viewBox="0 0 480 268" fontSize="14" fontFamily="Arial, sans-serif" fill={ink} role="img">
    <title>{s.site} · {v.rows[mode]}</title>{box(0,0,480,268,'white')}
    {mode===0&&<>
      {label(118,25,'Die-side map')}{label(354,25,'Visible light')}
      {box(26,44,186,177,'#f0f5f3')}
      <path d="M33 66V51H48" stroke={ink} fill="none" strokeWidth="4"/>
      {Array.from({length:9},(_,i)=>{
        const id='ABC'[Math.floor(i/3)]+(i%3+1),x=64+55*(i%3),y=80+53*Math.floor(i/3)
        return <g key={id}><circle cx={x} cy={y} r="21" fill={id===s.site?teal:'#d9e4df'}/>{label(x,y+5,id,id===s.site?'white':ink)}</g>
      })}
      {label(118,246,'+x right  /  +y down')}
      <path d="M311 43H397L384 71H324Z" fill="#71828b"/>
      <path d="M325 71Q354 93 383 71" fill={glass}/>
      <path d={'M'+(354-29*s.na)+' 79L354 119L'+(354+29*s.na)+' 79'} fill="#f7d780" stroke="#b67c22" strokeWidth="1.5"/>
      {box(256,119,196,30,si)}{label(354,139,'Si die','white')}
      {box(263,149,182,52,film)}{box(322,149,64,25,cu)}{box(322,174,64,17,tin)}
      {box(311,191,86,10,cu)}{box(250,201,208,20,glass)}
      {label(354,246,'r = '+v.res.toFixed(2)+' µm  /  surface')}
    </>}
    {mode===1&&<>
      {label(116,24,'Parallel rays')}{label(349,24,'Joint plane · top view')}
      {box(20,121,192,62,glass)}{box(68,78,96,33,tin)}{box(61,111,110,10,cu)}{box(95,183,42,12,cu)}
      <path d="M20 111H212" stroke={ink} strokeDasharray="3 3"/>
      {[95,137].map(x=><line key={x} x1={x+dx*143/72} y1="40" x2={x-dx*28/72} y2="211" stroke="#875724" strokeWidth="1.6"/>)}
      <path d="M116 111V183" stroke="#466b73" strokeDasharray="3 3"/>
      {label(63,155,'24 µm')}{label(116,241,'Tilt '+s.tilt+'°')}
      {box(231,38,236,187,'#edf2f1')}
      <circle cx="349" cy="132" r={16*3.6} fill="#b8c6c9" stroke="#687f85"/>
      <rect x={349+(dx-7)*3.6} y="38" width={14*3.6} height="187" fill="#556870" fillOpacity=".62"/>
      {dot(349,132,3.6,true)}<path d="M344 132h10M349 127v10" stroke={ink}/>
      {label(349,246,'Cu shift '+dx.toFixed(1)+' µm')}
    </>}
    {mode===2&&<>
      {label(160,24,'A-scan · envelope')}{label(395,24,'C-scan')}
      {box(time(s.gate-6),48,12*2.45,148,'#f5deb2')}
      <path d="M30 48V196H300" stroke={ink} fill="none"/>
      <polyline points={Array.from({length:441},(_,i)=>time(i/4)+','+(196-130*signal(i/4))).join(' ')} stroke={teal} strokeWidth="2.4" fill="none"/>
      {label(time(target),44,'Target',red)}
      <path d={'M'+time(target)+' 50V196'} stroke={red} strokeDasharray="3 3"/>
      {[0,20,40,60,80,100].map(t=><g key={t}>{label(time(t),215,String(t))}</g>)}
      {label(162,246,'Time bin · a.u.')}
      {box(318,54,154,154,v.wrong?'#98aab1':'#e9efed')}
      <circle cx="395" cy="131" r="64" fill={v.hit?'#8eb9bc':'none'} stroke="#5c7f85" strokeDasharray="4 3"/>
      {v.hit&&dot(395,131,4)}
      {label(395,244,v.hit?'Target gate':v.wrong?'Other echo':'Off gate')}
    </>}
    {mode===3&&<>
      {label(108,25,s.site+' · target map')}{label(346,25,s.cut+'–Z section')}
      <circle cx="108" cy="132" r="80" stroke="#9a611d" fill="#f2e2ce"/>
      <path d="M23 132H193M108 47V217" stroke="#96795d" strokeDasharray="4 4"/>
      {dot(108,132,5)}
      <path d={horizontal?'M12 '+y+'H204':'M'+p+' 36V228'} stroke={ink} strokeWidth="2.4"/>
      {label(108,251,(horizontal?'y':'x')+' = '+s.offset+' µm')}
      {box(232,54,228,132,film)}{box(346-6*pad,54,12*pad,55,cu)}{box(346-6*pad,109,12*pad,58,tin)}
      {box(232,167,228,19,cu)}{box(232,186,228,35,glass)}
      {label(346,86,'Cu pillar')}{label(346,139,'Solder')}{label(346,181,'Cu land')}{label(346,209,'Glass')}
      {width>0&&<rect x={346+(along-width/2)*6} y="159" width={width*6} height="8" fill="white" stroke={red} strokeWidth="1.5"/>}
      {label(346,250,width?'Chord '+width.toFixed(2)+' µm':'No finite chord')}
    </>}
  </svg>
}
