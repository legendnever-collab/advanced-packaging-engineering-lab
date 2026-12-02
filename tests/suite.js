const output=document.querySelector("#status"),run=document.querySelector("#run");
const wait=ms=>new Promise(done=>setTimeout(done,ms));
async function profile(width,height){
 const frame=document.createElement("iframe");
 frame.width=width;frame.height=height;frame.title=width+"px M0";
 frame.src="../dist/Packaging_Lab_M4.html#process/proc-tgv";document.querySelector("#mount").replaceChildren(frame);
 const doc=()=>frame.contentDocument,one=s=>doc().querySelector(s),all=s=>Array.from(doc().querySelectorAll(s));
 let count=0;
 function check(ok,label){if(!ok)throw Error(width+"px / "+label);count++}
 async function until(test){for(let i=0;i<150;i++){if(test())return;await wait(25)}throw Error("render timeout")}
 async function click(s,parent=doc()){const el=parent.querySelector(s);check(el&&el.getClientRects().length,"click "+s);el.click();await wait(50)}
 async function nav(id){if(width<821)await click(".hamb");await click('nav a[href="#'+id+'"]');check(frame.contentWindow.location.hash==="#"+id,"nav "+id);check(doc().documentElement.scrollWidth<=width,"page width "+id)}
 async function fill(s,text){const el=one(s);Object.getOwnPropertyDescriptor(frame.contentWindow.HTMLInputElement.prototype,"value").set.call(el,text);el.dispatchEvent(new frame.contentWindow.Event("input",{bubbles:true}));await wait(50)}
 const asset=()=>one("figure")?.dataset.asset;
 await until(()=>asset());check(asset()==="M0-X02","initial TGV stage");check(frame.contentWindow.innerWidth===width,"viewport");
 await nav("architecture");
 for(const [id,target] of [["pcb","A001-01"],["fcbga","A003-01"],["silicon","A004-01"],["glass","A005-01"]]){
  await click('.tabs a[href="#architecture/'+id+'"]');check(asset()===target&&one("figure img").naturalWidth>0,"stack "+id);
 }
 await nav("process");
 const stages=all(".flow a").map(a=>a.getAttribute("href"));
 for(const [i,href] of stages.entries()){
  await click('.flow a[href="'+href+'"]');check(asset()==="M0-X0"+(i+1)&&one("figure img").naturalWidth>0,"stage "+i);
  if(i){await click(".figbar button:first-child");check(asset()==="M0-X0"+i,"before");await click(".figbar button:last-child");check(asset()==="M0-X0"+(i+1),"after")}
 }
 for(const id of ["proc-tgv","proc-plate"]){
  await click('.row[href="#lesson/'+id+'"]');check(all("details").length===10,"10 sections");
  for(const d of all("details")){if(!d.open)await click("summary",d);check(d.open&&d.querySelector("p").innerText.length>8,"lesson body")}
  for(const b of all(".variants button")){b.click();await wait(40);check(b.getAttribute("aria-pressed")==="true"&&all("figure img")[1].naturalWidth>0,"lesson drawing")}
  await click(".back");
 }
 await nav("failure");
 for(const id of ["fail-void","fail-crack"]){
  await click('.tabs a[href="#failure/'+id+'"]');
  for(const b of all(".variants button")){b.click();await wait(40);check(b.getAttribute("aria-pressed")==="true"&&one("figure img").naturalWidth>0,"failure drawing")}
  await click(".action");
  for(const b of all(".choices button")){b.click();await wait(40);check(b.getAttribute("aria-pressed")==="true"&&one(".feedback p").innerText.length>10,"feedback")}
  await click(".scenario .textlink");
 }
 await nav("decision");await nav("lab");
 const length=()=>one('[data-result="length"]')?.textContent;
 check(length()==="13 µm","default ΔL");await fill('input[aria-label="온도 변화 ΔT"]',"-100");check(length()==="-13 µm","cooling");
 await fill('input[aria-label="기준 길이 L₀"]',"0");check(!!one('[role="alert"]')&&!length(),"invalid");
 await fill('input[aria-label="Cu 평균 CTE"]',"");check(!!one('[role="alert"]'),"empty");await click(".sectionhead button");check(length()==="13 µm","reset");
 await nav("intel");check(all(".reference").length===13,"inventory");
 await click('.tabs a[href="#intel/lg"]');check(all(".reference").length===2&&all(".reference a").every(a=>a.hostname==="www.lginnotek.com"),"LG official destinations");
 await click(".searchlink");for(const [q,match] of [["tgv",true],["과도금층",true],["zq999",false],["",true]]){await fill(".searchbox",q);check((all(".term").length>0)===match,"query "+q)}
 await fill(".searchbox","과도금층");await click(".term a");check(asset()==="M0-X05","term → CMP");await click(".refs a");check(all(".reference").length===1,"source detail");
 frame.contentWindow.history.back();await until(()=>asset());check(asset()==="M0-X05","browser back");
 check(!frame.contentWindow.performance.getEntriesByType("resource").some(r=>/^https?:/.test(r.name)),"external assets");return count;
}
run.onclick=async()=>{run.disabled=true;output.textContent="";try{for(const [w,h] of [[1440,900],[390,844],[360,800]]){const n=await profile(w,h);output.textContent+="PASS · "+w+" × "+h+" · "+n+" assertions\n"}}catch(e){output.textContent+="FAIL · "+e.message}finally{run.disabled=false}};
