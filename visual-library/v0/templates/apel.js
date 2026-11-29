(function(global){
'use strict';
const data=global.APEL_DATA;
function geometry(type,v){
 const {cu,glass,solder,diel}=data.palette;
 const poly=(p,c)=>'<polygon points="'+p.map(a=>a.join(',')).join(' ')+'" fill="'+c+'" stroke="#334b52" stroke-width=".5"/>';
 const rect=(x,y,w,h,c)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c);
 let shapes='',message='';
 if(type==='T003'){
  const [h,d,angle,t,state]=v;
  const bottom=d-2*h*Math.tan(angle*Math.PI/180),inset=t/Math.cos(angle*Math.PI/180);
  message='Glass '+h+' µm · Entry Ø '+d+' µm · Taper '+angle+'° · Seed '+t+' µm · Exit Ø '+bottom.toFixed(1)+' µm · AR (H/D entry) '+(h/d).toFixed(2);
  if(bottom<=0||(state!=='Open'&&bottom<=2*inset))message+=' · 입력 형상에서 관통 개구가 닫힙니다.';
  else{
   const scale=Math.min(166/h,166/d),a=d*scale/2,b=bottom*scale/2,H=h*scale,y=42;
   for(const k of [-1,1]){
    const edge=210+k*188,A=210+k*a,B=210+k*b;
    shapes+=poly([[edge,y],[A,y],[B,y+H],[edge,y+H]],glass);
    if(state!=='Open')shapes+=poly([[A,y],[B,y+H],[B-k*inset*scale,y+H],[A-k*inset*scale,y]],cu);
   }
   if(state==='Cu filled')shapes+=poly([[210-a+inset*scale,y],[210+a-inset*scale,y],[210+b-inset*scale,y+H],[210-b+inset*scale,y+H]],cu);
  }
 }else{
  const [pitch,d,h,cap]=v,k=Math.min(304/(pitch+d),152/(h+cap));
  for(const x of [210-pitch*k/2,210+pitch*k/2]){
   shapes+=rect(x-d*k/2,198-h*k,d*k,h*k,cu)+rect(x-d*k/2,198-(h+cap)*k,d*k,cap*k,solder);
  }
  shapes+=rect(22,198,376,14,diel);
  message='Pitch '+pitch+' µm · Pillar Ø '+d+' µm · Pillar '+h+' µm · Solder '+cap+' µm · Edge clearance '+(pitch-d)+' µm'+(pitch<=d?' · 접촉 또는 중첩':'');
 }
 return {svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 240"><rect width="420" height="240" fill="#fbfcf8"/>'+shapes+'</svg>',message};
}
const failROI={E001:[[149,150],[170,112],[170,148],[169,144]],E002:[[141,116],[50,136],[201,165]],E003:[[157,147],[157,147],[157,147]],E004:[[217,179],[172,203],[172,81]],E005:[[103,151],[161,143],[103,157],[227,153],[102,154],[101,123]]};
function mount(host,type,assetId){
 host.replaceChildren();const doc=host.ownerDocument;
 const add=(p,tag,text)=>{const e=doc.createElement(tag);p.append(e);if(text!=null)e.textContent=text;return e;};
 const tools=add(host,'div');tools.className='controls';const views=add(host,'div');views.className='views';const desc=add(host,'p');
 function field(label,kind,values,value){
  const wrap=add(tools,'label',label+' '),el=add(wrap,kind==='select'?'select':'input');
  if(kind==='select')values.forEach(v=>add(el,'option',v).value=v);
  else{el.type=kind;if(kind==='range')[el.min,el.max,el.step]=values;}
  if(kind==='checkbox')el.checked=value;else el.value=value;
  el.oninput=update;return el;
 }
 function panel(name,svg){const section=add(views,'section');add(section,'h3',name);const frame=add(section,'div');frame.innerHTML=svg;return frame;}
 const sel=(l,v,ini)=>field(l,'select',v,ini||v[0]),chk=(l,v)=>field(l,'checkbox',[],v);
 const btn=(l,fn)=>{add(tools,'button',l).onclick=fn;};
 let asset,state,comparison,highlight,mat,explode,layer,show,filters={},sliders=[],mode,previous='';
 if(type==='T001'){
  const a=data.assets.find(x=>x.assetId==='A003');
  mat=sel('Material',a.relatedMaterialIds,'cu');highlight=chk('Highlight',true);explode=chk('Explode',false);
  layer=sel('Layer',['All','Die and bump','Upper build-up','Core','Lower build-up','BGA']);show=chk('Show layer',true);
  a.relatedMaterialIds.forEach(m=>filters[m]=chk(m,true));
 }else if(type==='T002'||type==='T005'){
  const ids=data.assets.filter(a=>type==='T005'?a.assetId.startsWith('E'):a.kind==='process sequence').map(a=>a.assetId);
  asset=sel('Asset',ids,ids.includes(assetId)?assetId:ids[0]);state=sel('State',[]);
  if(type==='T002'){
   btn('Previous',()=>{state.selectedIndex=Math.max(0,state.selectedIndex-1);update();});btn('Next',()=>{state.selectedIndex=Math.min(state.options.length-1,state.selectedIndex+1);update();});comparison=chk('Before / After',true);
  }else highlight=chk('Highlight region',true);
 }else{
  const specs=type==='T003'?[['Glass thickness',80,600,5,300],['Entry diameter',40,180,1,100],['Taper angle',0,12,.1,4],['Seed thickness',.1,4,.1,1]]:[['Pitch',30,160,1,80],['Pillar diameter',10,90,1,35],['Pillar height',10,100,1,45],['Solder height',2,45,1,15]];
  sliders=specs.map(([key,min,max,step,v])=>field(key,'range',[min,max,step],v));
  if(type==='T003')mode=sel('Via state',['Open','Seed','Cu filled']);
 }
 function update(){
  views.replaceChildren();
  if(type==='T001'){
   const frame=panel('FC-BGA · A003',data.images.A003[0]),svg=frame.querySelector('svg');
   svg.querySelector('.annotations').remove();svg.querySelectorAll('text,path').forEach(n=>{if(!n.closest('[data-material]'))n.remove();});
   svg.setAttribute('viewBox','0 32 346 215');
   for(const g of svg.querySelectorAll('[data-material]')){
    const b=g.getBBox(),y=b.y+b.height/2,k=y<109?0:y<123?1:y<158?2:y<171?3:4;
    const m=g.dataset.material,match=layer.selectedIndex===k+1;
    if(filters[m]?.checked===false||(!show.checked&&(match||layer.selectedIndex===0)))g.style.display='none';
    if(highlight.checked&&(m===mat.value||match)){g.style.stroke='#173b43';g.style.strokeWidth='3';}
    if(explode.checked)g.setAttribute('transform','translate(0 '+((k-2)*14)+')');
   }
   desc.textContent='A003의 소재와 층을 선택해 강조하거나 숨깁니다. Exploded view의 층 간격은 교육용입니다.';
  }else if(type==='T002'||type==='T005'){
   const a=data.assets.find(x=>x.assetId===asset.value);
   if(previous!==a.assetId){state.replaceChildren();a.states.forEach(s=>add(state,'option',s.title).value=s.stateId);state.selectedIndex=type==='T005'?1:0;previous=a.assetId;}
   const i=state.selectedIndex,imgs=data.images[a.assetId];
   if(type==='T005'||(comparison.checked&&i>0)){const j=type==='T005'?0:i-1;panel(a.states[j].title,imgs[j]);}
   let img=imgs[i];
   if(type==='T005'&&i&&highlight.checked){
    const [x,y]=failROI[a.assetId][i-1];img=img.replace('</svg>','<ellipse cx="'+x+'" cy="'+y+'" rx="29" ry="20" fill="none" stroke="#be3939" stroke-width="2.5" stroke-dasharray="5 3"/></svg>');
   }
   panel(a.states[i].title,img);
   const entry=a.states[i];
   desc.textContent=(entry.observation?[entry.observation,'원인 후보 — '+entry.possibleCause,'검증 — '+entry.inspection].join('  ·  '):a.description)+'  ·  관련 공정 '+a.relatedProcessIds.join(', ');
  }else{
   const vals=sliders.map(e=>Number(e.value));if(mode)vals.push(mode.value);
   const g=geometry(type,vals);panel(type==='T003'?'TGV section':'Adjacent pillars',g.svg);desc.textContent=g.message+'  |  Educational Example · 입력 범위는 가상 형상 탐색용입니다.';
  }
 }
 update();return {destroy(){host.replaceChildren();}};
}
global.APEL={mount,geometry};
})(window);
