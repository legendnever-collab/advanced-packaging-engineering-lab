const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
/* Small DOM adapter for event-handler tests. Layout is outside this test. */
class Element {
 constructor(tag,doc){this.tag=tag;this.ownerDocument=doc;this.children=[];this.style={};this.attributes={};this.value='';this._selected=0;}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=nodes;}
 get options(){return this.children;}
 get selectedIndex(){return this._selected;}
 set selectedIndex(i){this._selected=i;this._value=this.children[i]?.value;}
 get value(){if(this.tag==='select')return this.children[this._selected]?.value;return this._value;}
 set value(v){this._value=v;if(this.tag==='select')this._selected=this.children.findIndex(x=>x.value===v);}
 setAttribute(k,v){this.attributes[k]=v;}
 scrollIntoView(){}
 querySelector(q){if(q==='svg'){
   this.groups=[...this.innerHTML.matchAll(/<g [^>]*data-material="([^"]+)"[^>]*><(rect|ellipse) ([^>]+)\/>/g)].map(m=>{
    const a=Object.fromEntries([...m[3].matchAll(/([a-z]+)="([0-9.]+)"/g)].map(x=>[x[1],+x[2]])),g=new Element('g',this.ownerDocument);
    g.dataset={material:m[1]};g.getBBox=()=>m[2]==='rect'?a:{y:a.cy-a.ry,height:2*a.ry};return g;});
   return this;}return {remove(){}};}
 querySelectorAll(q){return q==='[data-material]'?this.groups:[];}
}
const document={createElement:t=>new Element(t,document),getElementById:k=>nodes[k]};
const nodes=Object.fromEntries([...fs.readFileSync('preview/index.html','utf8').matchAll(/id="([^"]+)"/g)].map(m=>[m[1],document.createElement(m[1]==='state'?'select':'div')]));
let tick;const ctx={document,window:null,console,setInterval:f=>{tick=f;return 1},clearInterval:()=>{tick=null}};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['preview/catalog.js','templates/apel.js','preview/gallery.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
assert.equal(nodes.cards.children.length,30);nodes.nav.children[5].onclick();assert.equal(nodes.cards.children.length,5);nodes.nav.children[0].onclick();nodes.query.value='B005';nodes.query.oninput();assert.equal(nodes.cards.children.length,1);nodes.cards.children[0].onclick();assert.equal(nodes.state.options.length,11);
nodes.play.onclick();tick();assert.equal(nodes.state.selectedIndex,2);nodes.plus.onclick();assert.equal(nodes.drawing.style.width,'150%');
for(const a of ctx.APEL_DATA.assets){vm.runInContext('selectAsset("'+a.assetId+'")',ctx);for(let i=0;i<=a.states.length;i++){nodes.state.selectedIndex=i;nodes.state.onchange();assert(fs.existsSync(nodes.drawing.src.slice(3)));}}
for(const type of ['T001','T002','T003','T004','T005']){
 const h=document.createElement('div'),instance=ctx.APEL.mount(h,type,type==='T002'?'B005':'E005');
 const [controls,views,desc]=h.children;
 const field=name=>controls.children.find(n=>n.textContent===name+' ').children[0];
 if(type==='T001'){field('Explode').checked=true;field('Explode').oninput();field('cu').checked=false;field('cu').oninput();let groups=views.children[0].children[1].groups;assert(groups.some(g=>g.dataset.material==='cu'&&g.style.display==='none'));assert(groups.some(g=>g.attributes.transform));field('Layer').selectedIndex=3;field('Show layer').checked=false;field('Show layer').oninput();groups=views.children[0].children[1].groups;assert(groups.some(g=>g.dataset.material==='core'&&g.style.display==='none'));}
 if(type==='T002'){controls.children.find(n=>n.textContent==='Next').onclick();assert.equal(field('State').selectedIndex,1);assert.equal(views.children.length,2);}
 if(type==='T003'){field('Via state').value='Cu filled';field('Taper angle').value=12;field('Taper angle').oninput();assert(desc.textContent.includes('닫힙니다'));field('Taper angle').value=0;field('Taper angle').oninput();assert(desc.textContent.includes('3.00'));}
 if(type==='T004'){field('Pitch').value=30;field('Pitch').oninput();assert(desc.textContent.includes('-5 µm'));}
 if(type==='T005'){field('State').selectedIndex=3;field('State').oninput();assert.equal(views.children.length,2);assert(views.children[1].children[1].innerHTML.includes('stroke-dasharray="5 3"'));field('Highlight region').checked=false;field('Highlight region').oninput();assert(!views.children[1].children[1].innerHTML.includes('stroke-dasharray="5 3"'));}
 instance.destroy();assert.equal(h.children.length,0);
}
console.log('PASS: 30 assets / 104 states; gallery and five template controllers');
