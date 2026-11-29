from pathlib import Path
import json,subprocess,concurrent.futures
from scenes import *
from catalog import rows,refs,diagnosis
root=Path(__file__).resolve().parents[1]
def save(path,data):
 p=root/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(data,encoding='utf-8')
def jsontext(o):return json.dumps(o,ensure_ascii=False,indent=2)
def svg(w,h,body):return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" fill="#263e43" font-family="DejaVu Sans, sans-serif"><rect width="{w}" height="{h}" fill="#fbfcf8"/>{body}</svg>'
def txt(x,y,t,sz):return f'<text x="{x}" y="{y}" font-weight="600" font-size="{sz}">{html.escape(t)}</text>'
dirs=['A_architecture','B_substrate_process','C_interposer_process','D_bump_bonding','E_failure']
templates=['T001_layer_stackup','T002_process_sequence','T003_tgv_geometry','T004_bump_geometry','T005_failure_comparison']
assets=[];images={}
for row in rows.splitlines():
 id,title,names,desc,ref=row.split('|');idx='ABCDE'.index(id[0]);states=names.split(' / ');d='assets/'+dirs[idx]+'/'+id+'/';cells=[];st=[];images[id]=[];mats=set()
 for i,name in enumerate(states):
  sid=f'{id}-{i+1:02}';s=Drawing(sid);[arch,pcb,glass,bump,failure][idx](s,id,i);mats.update(s.materials)
  cell=txt(22,26,sid+'   /   '+name,16)+'<path d="M22 38H548" stroke="#b5c2b9"/>'+s.body()+txt(24,245,'SECTION VIEW    /    NOT TO SCALE',10)
  cells.append(cell);img=svg(570,255,cell);images[id].append(img);save(d+sid+'.svg',img);st.append(dict(stateId=sid,title=name,svgPath=d+sid+'.svg'))
 cols=min(2,len(st));m=txt(22,31,id+'   /   '+title,22)+''.join(f'<g transform="translate({i%cols*570} {52+i//cols*255})">{c}</g>' for i,c in enumerate(cells))
 save(d+id+'.svg',svg(570*cols,52+255*math.ceil(len(st)/cols),m))
 kind='failure comparison' if idx==4 else 'route comparison' if id in ('C004','C005','C007') else 'process sequence' if len(st)>1 else 'cross-section'
 tids=['T001'] if idx==0 else ['T005'] if idx==4 else ['T002'] if kind=='process sequence' else []
 if id in ('C002','C003','C004','C005','C007'):tids.append('T003')
 if id in ('D001','D002','D003','D004','D005'):tids.append('T004')
 proc={'A001':['B001','B002'],'A002':['B003','B005'],'A003':['B005','D002'],'A004':['C007','D005'],'A005':['C005','C006'],'A006':['B005','C005'],'E001':['C004','C005'],'E002':['C002','C005'],'E003':['B002','B004'],'E004':['B002','C006'],'E005':['D002','D003','D005']}.get(id,[id])
 meta=dict(assetId=id,title=title,category=dirs[idx],kind=kind,relatedProcessIds=proc,relatedMaterialIds=sorted(mats),relatedFailureIds=[id] if idx==4 else [['E004','E005'],['E003','E004'],['E001','E002'],['E005']][idx],description=desc,svgPath=d+id+'.svg',pngPath=d+id+'.png',metadataPath=d+'metadata.json',interactiveTemplateId=next(iter(tids),None),interactiveTemplateIds=tids,reference=ref.split(),sourceLocation=[refs[k][1] for k in ref.split()],technicalAssumptions=[desc,'Published principles, educational section geometry.'],scalePolicy='Not to Scale',validationStatus='Source-checked educational schematic; independent expert review pending',version='0.1.0',revisionHistory=['0.1.0 · Initial V0 issue'],states=st)
 if id in diagnosis:
  for state,(obs,cause,test) in zip(st,diagnosis[id]):state.update(observation=obs,possibleCause=cause,inspection=test)
 assets.append(meta);save(meta['metadataPath'],jsontext(meta))
manifest=dict(version='0.1.0',assets=assets,templates=[dict(id=t[:4],path='templates/'+t+'/index.html') for t in templates])
save('ASSET_MANIFEST.json',jsontext(manifest));save('MATERIAL_PALETTE.json',jsontext(P));save('REFERENCE_REGISTER.json',jsontext({k:dict(title=v[0],location=v[1],url=v[2]) for k,v in refs.items()}))
save('preview/catalog.js','window.APEL_DATA='+jsontext(dict(assets=assets,refs=refs,images=images,palette=P,templates=templates))+';')
for t in templates:
 save('templates/'+t+'/index.html','<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="../../preview/style.css"><title>'+t+'</title><main><a href="../../preview/index.html">← Illustration Library</a><h1>'+t[5:].replace('_',' ').title()+'</h1><div id="host"></div></main><script src="../../preview/catalog.js"></script><script src="../apel.js"></script><script>APEL.mount(document.querySelector("#host"),"'+t[:4]+'",new URLSearchParams(location.search).get("asset"));</script></html>')
def render(a):subprocess.run(['inkscape',str(root/a['svgPath']),'--export-width=2400','--export-filename='+str(root/a['pngPath'])],check=True,capture_output=True)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(3) as pool:list(pool.map(render,assets))
