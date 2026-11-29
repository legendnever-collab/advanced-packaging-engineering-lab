import {useState} from "react";
import {manifest,references,steps} from "./store";
const paths:Record<string,string>={
 layers:"M12 3 2 8l10 5 10-5z M2 12l10 5 10-5 M2 16l10 5 10-5",
 flow:"M3 4h6v5H3z M15 16h6v5h-6z M6 9v9h9 M9 6h9v10",
 pulse:"M2 15h5l3-9 5 14 3-9h4",lab:"M9 3h6 M10 3v6L4 19q0 2 2 2h12q2 0 2-2l-6-10V3 M7 15h10",
 branch:"M6 21V5m-3 3 3-4 3 4 M6 15q9 0 11-10m-4 3 4-4 3 4",
 book:"M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1z M12 6v14",
 search:"M18 18l4 4 M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0",menu:"M3 6h18 M3 12h18 M3 18h18",arrow:"M3 12h17m-6-6 6 6-6 6",target:"M3 12h5m8 0h5M12 3v5m0 8v5 M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0"
};
export function Icon({name,size=18}:{name:string,size?:number}){
 return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}
export function Head({kicker,title,desc}:{kicker:string,title:string,desc:string}){
 return <header><div className="kicker">{kicker}</div><h1>{title}</h1><p>{desc}</p></header>
}
export function Action({to,children}:{to:string,children:React.ReactNode}){
 return <a className="action" href={"#"+to}>{children}<Icon name="arrow" size={15}/></a>
}
export function Refs({ids}:{ids:string[]}){
 return <div className="refs"><b>근거 자료</b>{ids.map(id=><a key={id} href={"#intel/"+id}>{references.find(r=>r.id===id)?.title} ↗</a>)}</div>
}
const files=import.meta.glob<string>("../illustrations/svg/*.svg",{eager:true,query:"?raw",import:"default"});
export function Diagram({id}:{id:string}){
 const asset=manifest.find(a=>a.id===id)!;
 return <figure data-asset={id}><img alt={id+" "+asset.title+" 교육용 단면"} src={"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(files["../illustrations/svg/"+id+".svg"])}/><figcaption><span>{id}</span>교육용 단면 · Not to Scale</figcaption></figure>
}
export function Stage({index}:{index:number}){
 const [before,setBefore]=useState(false);
 return <div className="drawing"><div className="figbar"><b>●　CROSS-SECTION</b>{index>0&&<div>{["공정 전","공정 후"].map((v,j)=><button key={v} aria-pressed={before===(j===0)} onClick={()=>setBefore(j===0)}>{v}</button>)}</div>}</div><Diagram id={steps[before?Math.max(0,index-1):index].assetId}/></div>
}
export function Variant({ids}:{ids:string[]}){
 const [id,set]=useState(ids[0]);
 return <div className="drawing"><div className="figbar"><b>●　DETAIL VIEW</b></div><Diagram id={id}/><div className="variants">{ids.map(s=><button key={s} aria-pressed={s===id} onClick={()=>set(s)}>{manifest.find(a=>a.id===s)?.title}</button>)}</div></div>
}
