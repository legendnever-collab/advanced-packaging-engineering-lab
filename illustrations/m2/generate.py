"""Editable educational SVG sections. Coordinates are display units."""
from pathlib import Path
import json
out = Path(__file__).parent
cu, film, pr = '#C38C48', '#8EB19A', '#AB91C7'
def box(x,y,w,h,c):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>'
def txt(x,y,s):
    return f'<text x="{x}" y="{y}" font-size="13">{s}</text>'
def poly(coords,c):
    return f'<polygon points="{coords}" fill="{c}"/>'
assets=[]
def save(key,parts,ref):
    (out/(key+'.svg')).write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 175" font-family="sans-serif" fill="#263e43"><title>'+key+'</title>'+box(0,0,320,175,'#fbfcf8')+''.join(parts)+'</svg>')
    assets.append(dict(id=key,revision='1.0',file=key+'.svg',reference=ref))
for route in ['SAP','mSAP']:
    thickness=3 if route=='SAP' else 7
    y=115-thickness
    for i,name in enumerate(['Cathode base','Developed opening','Pattern plating','Resist stripped','Flash etched']):
        a=[txt(12,22,route+' / '+name),box(18,115,284,26,film),txt(26,134,'Dielectric')]
        if i<4:a.append(box(18,y,284,thickness,cu))
        if i in (1,2):
            a.extend(poly(p,pr) for p in [f'18,60 70,60 76,{y} 18,{y}',f'130,60 182,60 188,{y} 124,{y}',f'242,60 302,60 302,{y} 236,{y}'])
        for x in (70,182):
            if i in (2,3):a.append(poly(f'{x+6},{y} {x+2},80 {x+58},80 {x+54},{y}',cu))
            if i==4:a.append(poly(f'{x+9},115 {x+5},82 {x+55},82 {x+51},115',cu))
        if i==1:a += [txt(65,52,'Top CD'),txt(132,52,'PR web'),txt(77,107,'Base CD')]
        if i==3:a += [txt(125,102,'Common Cu')]
        if i==4:a += [txt(135,102,'Gap')]
        a.append(txt(14,164,'A–A′   /   Left: N1   ·   Right: N2'))
        save(f'M2-{route}-{i}',a,'IMAPS; Mitsui; V0 B005/B006')
for n in (1,2):
    save(f'M2-N{n}',[txt(15,23,f'N{n} / longitudinal section'),box(15,64,290,72,film),box(30,59,60,6,cu),box(55,64,12,26,cu),box(55,86,90,6,cu),box(182,86,78,6,cu),box(249,91,11,27,cu),box(223,118,63,7,cu),txt(15,48,f'Bump pad P{n}'),txt(183,151,f'Fan-out via pad Q{n}'),'<path d="M145 89h37" stroke="#347384" stroke-dasharray="3 3"/>',txt(100,73,'Off-plane path')],'Educational topology')
for short in (True,False):
    key='short' if short else 'neck'
    a=[txt(15,24,'Post-etch / local section'),box(18,115,284,22,film),box(65 if short else 88,87,55 if short else 17,28,cu),box(189,87,54,28,cu)]
    if short:a += [box(120,111,69,4,'#756e66'),txt(80,68,'Unidentified floor contrast')]
    else:a += [txt(62,65,'N1 neck'),txt(179,65,'N2 control')]
    a.append(txt(12,163,'Educational example / not to scale'))
    save('M2-'+key,a,'Educational hypothesis')
(out/'manifest.json').write_text(json.dumps(assets,indent=2)+'\n')
