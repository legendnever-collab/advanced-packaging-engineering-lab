import {title as drTitle} from '../content/book/decision'
import {title as doeTitle} from '../content/book/doe';
import {title as faTitle} from '../content/book/inspection';
import {title as reliabilityTitle} from '../content/book/reliability';
import {useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import {Icon,Action} from "./Shared";
import {menus,steps} from "./store";
import {Process,Lesson} from "./pages/Process";
import {Architecture,Failure,Decision,Intel,Glossary} from "./pages/Knowledge";
import {Lab} from "./pages/Lab";
import {BuildUp} from "./pages/BuildUp";
import {Assembly,Rdl} from "./pages/Rdl";
import {Interposer} from "./pages/Interposer";
import {Bonding} from "./pages/Bonding";
import "./style.css";
import {Book} from "./pages/Book";
import {chapters} from "../content/book/chapters";
function App(){
 const [hash,setHash]=useState(location.hash.slice(1)),[menu,setMenu]=useState(false);
 const [raw,id=""]=hash.split("/"),page=raw||"book",current=menus.find(x=>x[0]===(["bonding","interposer","build-up","rdl","assembly"].includes(page)?"architecture":page==="lesson"?"process":page));
 useEffect(()=>{function change(){setHash(location.hash.slice(1));setMenu(false)}window.addEventListener("hashchange",change);return()=>window.removeEventListener("hashchange",change)},[]);
 useEffect(()=>{const deep=page==='chapter'&&hash.split('/')[2]==='deep'?document.getElementById('seminar'):null
 if(deep){deep.focus({preventScroll:true});deep.scrollIntoView({block:'start'})}
 else window.scrollTo(0,0)
 document.title=(page==="compare"?"장비 비교 실습":page==="equipment"?"공정 장비 심화":page==="coupon"?"Coupon 측정값 대조":page==="chapter"&&Number(id)===10?drTitle:page==="chapter"&&Number(id)===9?doeTitle:page==="chapter"&&Number(id)===8?faTitle:page==="chapter"&&Number(id)===7?reliabilityTitle:page==="chapter"?chapters[Number(id)-1]?.title||"전체 목차":["book","contents"].includes(page)?"Chip에서 Board까지":current?.[1]||"Technical Glossary")+" · Packaging Lab"},[page,id,current,hash]);
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenu(false)};window.addEventListener("keydown",close);return()=>window.removeEventListener("keydown",close)},[]);
 if(["book","contents","chapter","coupon","equipment","compare"].includes(page)) return <Book page={page} id={id}/>;
 let body;
 switch(page){
 case "bonding":body=<Bonding key={id} id={id}/>;break;
 case "interposer":body=<Interposer id={id}/>;break;
 case "assembly":body=<Assembly/>;break;
 case "rdl":body=<Rdl id={id}/>;break;
 case "process":body=<Process id={steps.some(s=>s.id===id)?id:"proc-tgv"}/>;break;
 case "build-up":body=<BuildUp/>;break;
 case "architecture":body=<Architecture id={id}/>;break;
 case "lesson":body=<Lesson key={id} id={id}/>;break;
 case "failure":body=<Failure id={id}/>;break;
 case "decision":body=<Decision key={id} id={id}/>;break;
 case "lab":body=<Lab/>;break;
 case "intel":body=<Intel id={id}/>;break;
 case "glossary":body=<Glossary/>;break;
 default:body=<><h1>페이지를 찾을 수 없습니다.</h1><Action to="process">공정 탐색으로 이동</Action></>
 }
 return <>{menu&&<button className="shade" aria-label="메뉴 닫기" onClick={()=>setMenu(false)}/>}
 <aside className={"sidebar "+(menu?"show":"")}><a href="#book" className="brand" onClick={()=>setMenu(false)}><span className="brandmark"><Icon name="layers" size={28}/></span><b>Packaging Lab<small>Engineering workspace</small></b></a>
 <div className="navlabel">WORKSPACE</div><nav aria-label="학습 메뉴">{menus.map(([key,en,ko,icon])=><a href={"#"+key} key={key} aria-current={current?.[0]===key?"page":undefined} onClick={()=>setMenu(false)}><Icon name={icon}/><span>{en}<small>{ko}</small></span></a>)}</nav>
 <div className="sidefoot"><a href="#book">《Chip에서 Board까지》 강의 홈</a><a href="#build-up" onClick={()=>setMenu(false)}>PCB/HDI Build-up · M1</a><a href="#glossary" onClick={()=>setMenu(false)}><Icon name="book"/>Technical Glossary</a><small>Advanced Packaging Engineering Lab</small></div></aside>
 <div className="work"><div className="topbar"><button className="hamb" aria-label="메뉴 열기" aria-expanded={menu} onClick={()=>setMenu(!menu)}><Icon name="menu"/></button><div>Workspace <span>›</span> <b>{current?.[1]||"Technical Glossary"}</b></div><a className="searchlink" href="#glossary"><Icon name="search" size={15}/>용어 검색</a></div><main>{body}</main></div></>
}
createRoot(document.getElementById("root")!).render(<App/>);
