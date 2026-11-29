'use strict';
const D=window.APEL_DATA,$=id=>document.getElementById(id);
let current,category='All',zoom=1,timer=null;
function add(parent,tag,text){const e=document.createElement(tag);parent.append(e);if(text!=null)e.textContent=text;return e;}
function link(p,label,url){add(p,'a',label).href=url;}
function stop(){clearInterval(timer);timer=null;$('play').textContent='재생';}
function draw(){const i=$('state').selectedIndex-1;$('drawing').src='../'+(i<0?current.svgPath:current.states[i].svgPath);$('drawing').alt=current.title+' · '+(i<0?'Composite':current.states[i].title);$('drawing').style.width=zoom*100+'%';}
function selectAsset(id){
 stop();current=D.assets.find(a=>a.assetId===id);zoom=1;
 $('title').textContent=id+' · '+current.title;$('kind').textContent=current.category+' / '+current.kind;$('caption').textContent=current.description;
 $('state').replaceChildren();add($('state'),'option','전체 Composite');current.states.forEach(s=>add($('state'),'option',s.title));$('state').selectedIndex=1;draw();
 $('play').hidden=current.kind!=='process sequence';$('links').replaceChildren();
 for(const [label,path] of [['Master SVG',current.svgPath],['PNG · 2400 px',current.pngPath],['Metadata',current.metadataPath]])link($('links'),label,'../'+path);
 current.interactiveTemplateIds.forEach(t=>link($('links'),t+' 열기','../templates/'+D.templates.find(n=>n.startsWith(t))+'/index.html?asset='+id));
 $('refs').replaceChildren();current.reference.forEach(k=>{const [title,loc,url]=D.refs[k],li=add($('refs'),'li');if(url)link(li,title,url);else li.textContent=title;li.append(' · '+loc);});
 $('status').textContent=current.validationStatus+' · '+current.scalePolicy;$('comparison').replaceChildren();if(id.startsWith('E'))APEL.mount($('comparison'),'T005',id);
}
function filter(){
 const q=$('query').value.trim().toLowerCase();
 const items=D.assets.filter(a=>(category==='All'||a.assetId.startsWith(category))&&[a.assetId,a.title,a.description,...a.relatedMaterialIds,...a.states.map(s=>s.title)].join(' ').toLowerCase().includes(q));
 $('count').textContent=items.length+'개 도면';$('cards').replaceChildren();
 items.forEach(a=>{const b=add($('cards'),'button');b.className='card';const im=add(b,'img');im.src='../'+a.states[a.states.length-1].svgPath;im.alt='';im.loading='lazy';add(b,'small',a.assetId);b.append(a.title);b.onclick=()=>{selectAsset(a.assetId);$('detail').scrollIntoView();};});
}
['All','A','B','C','D','E'].forEach((k,i)=>{const b=add($('nav'),'button',['전체','Architecture','Substrate','Interposer','Bonding','Failure'][i]);b.setAttribute('aria-pressed',k===category);b.onclick=()=>{category=k;[...$('nav').children].forEach(n=>n.setAttribute('aria-pressed',n===b));filter();};});
function advance(dir){const s=$('state');s.selectedIndex=Math.min(s.options.length-1,Math.max(0,s.selectedIndex+dir));draw();}
$('prev').onclick=()=>{stop();advance(-1);};$('next').onclick=()=>{stop();advance(1);};$('state').onchange=()=>{stop();draw();};
$('play').onclick=()=>{if(timer)return stop();if($('state').selectedIndex===current.states.length)$('state').selectedIndex=0;$('play').textContent='정지';timer=setInterval(()=>{advance(1);if($('state').selectedIndex===current.states.length)stop();},950);};
$('plus').onclick=()=>{zoom=Math.min(4,zoom+.5);draw();};$('minus').onclick=()=>{zoom=Math.max(.5,zoom-.5);draw();};$('query').oninput=filter;
D.templates.forEach(t=>link($('tools'),t.replace(/_/g,' '),'../templates/'+t+'/index.html'));selectAsset('A005');filter();
