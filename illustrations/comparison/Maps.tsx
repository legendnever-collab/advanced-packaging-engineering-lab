import {formatLength,rotated,sites,type Run,type View} from '../../src/models/comparison'

type Props={
  asset:string,title:string,view:View,selected:number,compact?:boolean,
  values:Record<Run,number[]>,onSelect:(i:number)=>void
}

export const projections={zero:'0° · Stage',tool:'180° · Stage',sample:'180° · Coupon'}
export function Maps({asset,title,view,values,selected,onSelect,compact=false}:Props){
  const all=Object.values(values).flat()
  const low=Math.min(...all),high=Math.max(...all)
  const coordinate=view==='sample'?'Coupon':'Stage'
  const colors=['#e8f1e9','#bedbd1','#87beb1','#478d84','#195858']
  const width=compact?324:648
  const offset=compact?316:0
  return <svg viewBox={'0 0 '+width+' '+(388+offset)} xmlns="http://www.w3.org/2000/svg" data-map={asset}
    role="group" aria-label={title+' / '+projections[view]} fontFamily="Arial, sans-serif" fill="#183d44">
    <title>{asset+' · '+title+' · '+projections[view]}</title>
    <rect width={width} height={388+offset} fill="#fff"/>
    <text x="20" y="24" fontSize="15" fontWeight="bold">{title} (µm)</text>
    <text x={width-20} y={compact?45:24} textAnchor="end" fontSize="14">{projections[view]} · NTS</text>
    {(['A','B'] as const).map((tool,n)=>{
      const run:Run=view==='zero'?tool==='A'?'A0':'B0':tool==='A'?'A180':'B180'
      return <g key={tool} transform={'translate('+(22+(compact?0:322*n))+' '+(compact?24+282*n:0)+')'}>
        <text x="0" y="54" fontSize="16" fontWeight="bold">Tool {tool}</text>
        <text x="278" y="54" fontSize="13" textAnchor="end">{coordinate} / +X →　+Y ↓</text>
        <rect x="0" y="64" width="282" height="243" rx="6" fill="#f0f3f0" stroke="#afc7c2"/>
        {sites.map((id,i)=>{
          const raw=view==='sample'?rotated(i):i
          const pos=view==='tool'?rotated(i):i
          const value=values[run][raw]
          const band=high===low?0:Math.round(4*(value-low)/(high-low))
          const caption=formatLength(value)
          return <g key={id} transform={'translate('+(7+90*(i%3))+' '+(71+77*Math.floor(i/3))+')'}
            role="button" tabIndex={0} aria-pressed={selected===pos}
            aria-label={tool+' · Stage '+sites[raw]+' · Coupon '+sites[pos]+' · '+caption+' µm'}
            onClick={()=>onSelect(pos)} onKeyDown={e=>{
              if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(pos)}
            }}>
            <rect width="86" height="73" rx="3" fill={colors[band]} stroke={selected===pos?'#bd521e':'none'} strokeWidth="3"/>
            <g fill={band>=3?'white':'#143e44'} textAnchor="middle">
              <text x="43" y="24" fontSize="14">{id}</text>
              <text x="43" y="52" fontSize={caption.length>7?14:18} fontWeight="bold">{caption}</text>
            </g>
          </g>
        })}
        <path d={view==='tool'?'M282 307h-18l18-18Z':'M0 64h18L0 82Z'} fill="#c25422"/>
      </g>
    })}
    <text x="22" y={333+offset} fontSize="14" fill="#a54720">▲ Coupon origin</text>
    <text x={width-22} y={333+offset} fontSize="14" textAnchor="end">Site · {sites[selected]}</text>
    <text x="22" y={368+offset} fontSize="14">Min {formatLength(low)}</text>
    {colors.map((fill,i)=><rect key={fill} x={width/2+(i-2.5)*(compact?16:70)} y={355+offset} width={compact?16:70} height="14" fill={fill}/>)}
    <text x={width-22} y={368+offset} fontSize="14" textAnchor="end">Max {formatLength(high)}</text>
  </svg>
}
