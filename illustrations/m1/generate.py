"""M1 educational sections. Coordinates are schematic, not physical units."""
from pathlib import Path
import json
from html import escape
root = Path(__file__).parent
cu, core, film, paper = '#C38C48', '#7D8D61', '#8EB19A', '#fbfcf8'
def rect(x,y,w,h,color):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{color}"/>'
def path(d,color):
    return f'<path d="{d}" fill="{color}"/>'
def label(x,y,value):
    return f'<text x="{x}" y="{y}" font-size="13">{escape(value)}</text>'
assets=[]
def save(key,title,parts):
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" role="img" font-family="sans-serif" fill="#263e43"><title>{escape(title)}</title>'+rect(0,0,400,210,paper)+label(15,23,title)+''.join(parts)+label(15,198,'Educational section · Not to scale')+'</svg>'
    (root/f'{key}.svg').write_text(svg)
    refs = {
        'M1-assembly':'https://amkor.com/packaging/laminate/fcbga/',
        'M1-pth':'Materials for Advanced Packaging, Ch. 7, p. 248',
        'M1-blind':'Materials for Advanced Packaging, Ch. 7, p. 248'
    }
    if key not in refs:
        stage=int(key[-1])
        refs[key]=['V0 B001','V0 B001/B006','V0 B002','V0 B003','V0 B004','V0 B005/B006','V0 B002'][stage]
        if 'fcbga' in key and stage>=2:
            refs[key]+=' · https://www.ajinomoto.com/assets/innovation/pdf/ABF-presentation.pdf'
    assets.append(dict(id=key,reference=refs[key],version='1.0.0',file=key+'.svg',title=title))
for route in ('pcb','fcbga'):
    pcb=route=='pcb'
    for stage,title in enumerate(['Core stock','Patterned Cu core','Laminated dielectric','Laser opening','Conditioned surface','Patterned plated Cu','Next build-up film']):
        parts=[rect(30,120,245,42,core),label(285,147,'Core datum')]
        if stage==0: parts += [rect(30,114,245,6,cu)]
        if stage:
            parts += [rect(100,114,100,6,cu),rect(207,114,40,6,cu)]
        if stage>=2:
            parts += [rect(30,65,245,49,film),rect(30,114,70,6,film),rect(200,114,7,6,film),rect(247,114,28,6,film),label(285,90,'RCC resin' if pcb else 'ABF film')]
            if pcb: parts += [rect(30,61,245,4,cu)]
        if stage>=3:
            parts += [path('M122 60h58l-13 54h-32z',paper)]
            if stage==3: parts += [rect(140,111,20,3,'#655449')]
        if stage>=5:
            if pcb: parts += [rect(30,61,245,4,paper)]
            parts += [path('M122 64h58l-13 50h-32z',cu),rect(90,58,124,7,cu)]
        if stage==6: parts += [rect(30,39,245,19,film),rect(30,58,60,7,film),rect(214,58,61,7,film)]
        save(f'M1-{route}-{stage}',title,parts)
for blind in (False,True):
    parts=[rect(50,65,230,93,film),rect(50,88,230,48,core)]
    levels=[65,88,135,157]
    for i,y in enumerate(levels):
        if not blind and i in (1,2):
            parts += [rect(50,y,56,4,cu),rect(186,y,94,4,cu)]
        else: parts += [rect(78,y,139,4,cu)]
        parts += [label(290,y+4,('S' if blind else 'L')+str(i+1))]
    if blind: parts += [path('M124 65h43l-7 24h-30z',cu)]
    else: parts += [rect(133,65,23,96,cu),rect(138,65,13,96,paper)]
    save('M1-blind' if blind else 'M1-pth','FC-BGA · Blind microvia' if blind else 'PCB · Plated through-hole',parts)
parts=[rect(95,38,118,24,'#65798b'),label(290,54,'Die')]
for x in (105,145,185):parts.append(rect(x,62,10,8,cu))
parts += [rect(54,70,215,23,film),rect(54,80,215,7,core),label(290,87,'FC-BGA')]
for x in (77,133,188,241):parts.append(f'<circle cx="{x}" cy="101" r="8" fill="#8896a5"/>')
parts += [rect(30,109,245,44,film),rect(30,120,245,20,core),label(290,139,'PCB'),path('M123 70h10l-2 8h-6z',cu),rect(112,69,32,3,cu),rect(115,77,31,3,cu),rect(190,109,14,44,cu),rect(194,109,6,44,paper)]
save('M1-assembly','Die to board · assembly context',parts)
(root/'manifest.json').write_text(json.dumps(assets,indent=2)+'\n')
