import {Comparison} from './Comparison'
import {Equipment} from './Equipment'
import {equipment} from '../../content/book/equipment'
import {machines} from '../models/equipment'
import {seminars} from '../../content/book/seminars'
import {Seminar,DeepLink} from './Seminar'
import {Review} from './Review'
import {title as drTitle,subject as drSubject} from '../../content/book/decision'
import {Doe} from './Doe';
import {title as doeTitle,subject as doeSubject} from '../../content/book/doe';
import {Inspection} from './Inspection';
import {title as faTitle,subject as faSubject} from '../../content/book/inspection';
import {Reliability} from './Reliability';
import {title,subject} from '../../content/book/reliability';
import {Coupon} from './Coupon';
import {Practical} from './Practical';
import {useRef,useState} from 'react';
import {chapters, type Plate} from '../../content/book/chapters';
import {sources} from '../../content/book/sources';
import cover from '../../illustrations/book/BK00.svg?inline';
import manifest from '../../illustrations/book/manifest.json';
import './book.css';

const contents=[...chapters,{title,subject},{title:faTitle,subject:faSubject},{title:doeTitle,subject:doeSubject},{title:drTitle,subject:drSubject}];
const sections = import.meta.glob('../../illustrations/book/BK*.svg',{eager:true,query:'?raw',import:'default'}) as Record<string,string>;
const number=(n:number)=>String(n).padStart(2,'0');

function Contents(){
 return <ol className="book-contents">{contents.map((ch,i)=><li key={ch.title}><a href={'#chapter/'+(i+1)}>
  <span className="book-no">{number(i+1)}</span><div><strong>{ch.title}</strong><small>{ch.subject}</small></div><span aria-hidden="true">→</span>
 </a></li>)}</ol>
}

type Selection = {group:number;stage:number};
function Figure({plates,title,selection,select}:{plates:Plate[];title:string;selection:Selection;select:(s:Selection)=>void}){
 const {group,stage}=selection;
 const [zoom,setZoom]=useState(false);
 const [board,showBoard]=useState(true),[die,showDie]=useState(true);
 const plate=plates[group], [id,name,caption]=plate.frames[stage];
 const meta=manifest.find(m=>m.id===id)!;
 return <section className="book-figure" aria-label={title}>
  <div className="plate-title"><h2>{title}</h2><span>{id} · REV {meta.revision}</span></div>
  {plates.length>1&&<div className="plate-choices" aria-label="구조 또는 공정">{plates.map((p,i)=><button key={p.name} aria-pressed={group===i} onClick={()=>select({group:i,stage:0})}>{p.name}</button>)}</div>}
  {plate.frames.length>1&&<div className="plate-steps" aria-label="공정 단계">{plate.frames.map(([,label],i)=><button key={label} aria-pressed={stage===i} onClick={()=>select({group,stage:i})}>{i+1} · {label}</button>)}</div>}
  <figure><div className={'book-canvas'+(zoom?' magnified':'')} tabIndex={zoom?0:undefined} aria-label={zoom?'확대 단면 · 좌우 스크롤':undefined}>
    <div className={'plate-svg'+(board?'':' hide-board')+(die?'':' hide-die')} data-asset={id} dangerouslySetInnerHTML={{__html:sections['../../illustrations/book/'+id+'.svg']}}/>
   </div>
   <div className="plate-tools">{meta.paths>0&&<button aria-pressed={board} onClick={()=>showBoard(!board)}><i className="net-board"/>Board I/O</button>}
   {meta.paths>1&&<button aria-pressed={die} onClick={()=>showDie(!die)}><i className="net-die"/>Die-to-Die</button>}
   <button className="zoom" aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?'− 기본 배율':'+ 단면 확대'}</button></div>
   <figcaption aria-live="polite"><strong>{name}</strong>{caption}</figcaption>
  </figure><small className="plate-meta">Educational Example · Not to scale · {meta.datum}</small>
 </section>
}

function Table({table}:{table:NonNullable<typeof chapters[number]['table']>}){
 return <div className="book-table"><table><thead><tr>{table.head.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{table.rows.map(row=><tr key={row[0]}>{row.map((v,i)=>i===0?<th scope="row" key={i}>{v}</th>:<td key={i}>{v}</td>)}</tr>)}</tbody></table></div>
}

function Chapter({n}:{n:number}){
 const chapter=chapters[n-1];
 const [selection,select]=useState<Selection>({group:0,stage:n===4?4:n===6?1:0});
 const drawing=useRef<HTMLDivElement>(null);
 function revisit(id:string){
   const group=chapter.plates.findIndex(p=>p.frames.some(f=>f[0]===id));
   const stage=chapter.plates[group].frames.findIndex(f=>f[0]===id);
   select({group,stage});
   drawing.current?.focus({preventScroll:true});
   drawing.current?.scrollIntoView({block:'start'});
 }

 return <main className="lecture"><div className="chapter-index"><a href="#contents">전체 목차</a><nav aria-label="장 바로가기">{contents.map((ch,i)=><a key={ch.title} aria-current={i+1===n?'page':undefined} aria-label={String(i+1)+'장 '+ch.title} href={'#chapter/'+(i+1)}>{number(i+1)}</a>)}</nav></div>
 <header className="lecture-heading"><span className="book-overline">제 {n} 장　/　{chapter.subject}</span><h1>{chapter.title}</h1><p>{chapter.lead}</p><DeepLink n={n}/>　{n>=4&&<button className="go-glass" onClick={()=>document.getElementById('glass-lab')?.scrollIntoView()}>Glass 실무 강의 · 단면과 장비 가격표 ↓</button>}</header>
 <div ref={drawing} tabIndex={-1}><Figure plates={chapter.plates} title={chapter.section} selection={selection} select={select}/></div>
 <article className="lecture-text">{chapter.body.map((part,i)=><section key={part.title}><h2>{part.title}</h2>
 {part.paragraphs.map(p=><p key={p}>{p}</p>)}{chapter.table&&i===1&&<Table table={chapter.table}/>}
 {chapter.revisit[i]&&<button className="book-revisit" onClick={()=>revisit(chapter.revisit[i][0])}>{chapter.revisit[i][1]} →</button>}
 <details><summary>{part.detail[0]}</summary><p>{part.detail[1]}</p></details></section>)}
 <blockquote>{chapter.close}</blockquote>
 <section className="book-resources"><h2>단면을 더 살펴보려면</h2><div>{chapter.links.map(([url,label])=><a href={'#'+url} key={url}>{label} →</a>)}</div>
 <details><summary>강의 근거와 적용 범위 · {chapter.refs.length}건</summary>{chapter.refs.map(key=>{const [label,scope,url]=sources[key];return <p key={key}><a href={url} target="_blank" rel="noreferrer">{label} →</a><br/>{scope}</p>})}<p>Published Data는 위 자료에서 확인한 구조와 공정에 한정한다. 단면과 모의 검사 결과는 Educational Example이다. 사례의 원인 후보는 Research Hypothesis이며, 근사식은 해당 가정에서만 쓰는 Engineering Estimation이다.</p></details>
 </section></article>
 {n>=4&&<section className="book-resources"><h2>이 장의 공정 장비 심화</h2><div>{machines.filter(m=>equipment[m].chapter===n).map(m=><a key={m} href={'#equipment/'+m}>{equipment[m].name} · {equipment[m].title}</a>)}</div></section>}
 <Seminar n={n} view={revisit}/>
 {n>=4&&<Practical chapter={n}/>}
 <nav className="book-turn" aria-label="장간 이동"><a href={n>1?'#chapter/'+(n-1):'#book'}>← {n>1?'이전 장':'강의 홈'}</a><a href={n<7?'#chapter/'+(n+1):'#contents'}>{'다음 장 · '+contents[n].title} →</a></nav>
 </main>
}

export function Book({page,id}:{page:string;id:string}){
 const n=Number(id);
 const machine=machines.find(m=>m===id)??"sputter";
 return <div className="book-shell"><header className="book-bar"><a href="#book" className="book-brand"><span aria-hidden="true">▤</span> APEL <small>Packaging Engineering Lab</small></a><nav><a href="#contents">목차</a><a href="#assembly">Explorer →</a></nav></header>
 {page==='compare'?<Comparison key={machine} kind={machine}/>:page==='equipment'?<Equipment key={machine} kind={machine}/>:page==='coupon'?<Coupon/>:page==='chapter'&&n===10?<Review/>:page==='chapter'&&n===9?<Doe/>:page==='chapter'&&n===8?<Inspection/>:page==='chapter'&&n===7?<Reliability/>:page==='chapter'&&Number.isInteger(n)&&n>=1&&n<=6?<Chapter key={n} n={n}/>:page==='book'?<main className="book-home">
 <header className="book-cover"><div className="cover-copy"><span className="book-overline">Advanced Packaging · 시각 강의</span><h1>Chip에서 <br/><em>Board</em>까지</h1><p>Die Pad에서 PCB까지, 하나의 전기적 연결을 따라<br className="wide-only"/> 패키지의 구조와 공정을 읽는 열 장의 강의.</p><div className="cover-actions"><a href="#chapter/1">1장부터 바로 읽기 <span>→</span></a><a href="#contents">전체 목차</a></div></div>
 <div className="cover-art"><img src={cover} alt="Silicon die와 Flip-chip bump, Package substrate, BGA, PCB의 분해도"/></div></header>
 <a className="deep-start" href="#chapter/1/deep"><b>1–10장 심화 강의</b><span>계산 예제와 단면 판독을 이어서 읽기 →</span></a><aside className="glass-entry"><strong>실무 강의 · Glass Interposer</strong><a href="#chapter/4">04　공정과 장비</a><a href="#chapter/5">05　양면 RDL</a><a href="#chapter/6">06　접합과 검사</a><a href="#chapter/7">07　재료와 신뢰성</a><a href="#chapter/8">08　불량 분석</a><a href="#chapter/9">09　요인실험</a><a href="#chapter/10">10　통합 설계 검토</a><a href="#equipment/sputter">장비 심화 · Sputter부터 Bonding까지 →</a><a href="#compare/plating">장비 비교 실습 · 회전 지도 →</a><a href="#coupon">Coupon CSV 대조 →</a></aside><section className="home-contents"><h2>강의 목차</h2><Contents/></section>
 </main>:<main className="book-toc"><span className="book-overline">Chip에서 Board까지</span><h1>{page==='chapter'?'장을 찾을 수 없습니다':'전체 목차'}</h1><Contents/><a className="cp-link" href="#equipment/sputter">공정 장비 심화 · 장비 구조와 시편 단면 →</a><a className="cp-link" href="#compare/plating">장비 비교 실습 · 시편을 돌리면 편차도 따라갈까요? →</a><div className="bb-index"><h2>심화 강의 바로가기</h2>{seminars.map((s,i)=><a key={s.heading} href={'#chapter/'+(i+1)+'/deep'}><b>{number(i+1)}</b>{s.heading}</a>)}</div><a className="cp-link" href="#coupon">6장 실습 · Coupon CSV 대조 →</a></main>}
 <footer className="book-footer">Advanced Packaging Engineering Lab <a href="#book">강의 홈 ↑</a></footer></div>
}
