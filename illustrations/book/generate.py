"""Generate editable, unscaled sections. Coordinates in drawing units, die side up."""
from pathlib import Path
from html import escape
import json

ROOT = Path(__file__).parent
PALETTE = dict(si='#517AA6', glass='#A7D5E1', cu='#C38C48', diel='#8EB19A',
               solder='#A4ABB4', pr='#A897C9', core='#7D8D61', mask='#397B67',
               bar='#737E8A', gold='#D9B84C', uf='#D2B49C', void='#374151', bg='#FAFAF5')
manifest = []

def box(x,y,w,h,m):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{PALETTE[m]}"/>'

def line(points, color, width, extra=''):
    return f'<polyline points="{points}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linejoin="round" {extra}/>'

def label(x,y,s,size=14):
    return f'<text x="{x}" y="{y}" font-family="DejaVu Sans,sans-serif" font-size="{size}" fill="#243C47">{escape(s)}</text>'

def ball(x,top,h,rx):
    return f'<ellipse cx="{x}" cy="{top+h/2}" rx="{rx}" ry="{h/2}" fill="{PALETTE["solder"]}" stroke="#697885"/>'

def export(id,title,parts,datum,ref,nets=()):
    routes=''.join(line(p,c,3,f'class="net" data-net="{name}" stroke-dasharray="6 3"') for (p,c),name in zip(nets,('board','die')))
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 590 274" role="img"><title>{escape(title)}</title><defs><pattern id="grid" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="#d5ddd8"/></pattern></defs><rect width="590" height="274" fill="#fafaf5"/><rect width="590" height="274" fill="url(#grid)"/>{"".join(parts)}{routes}</svg>'
    (ROOT/(id+'.svg')).write_text(svg)
    manifest.append(dict(id=id,revision='1.0',title=title,datum=datum,reference=ref,svg=id+'.svg',scale='Educational Example · Not to scale',paths=len(nets)))

def assembly(id,kind,two=True):
    inter=kind in ('Silicon interposer','Glass interposer','Organic interposer')
    glasscore=kind=='Glass core'
    bridge=kind=='Embedded bridge'
    a=[label(24,25,'SECTION A–A    /    DIE SIDE UP',11)]
    for x,name in [(78,'Die A')]+([(260,'Die B')] if two else []):
        a += [box(x,43,110,30,'si'),label(x+35,63,name)]
    deck=137 if inter else 93
    for x in ([101,161,286,348] if two else [101,161]):
        a += [box(x-9,73,18,4,'cu'),ball(x,77,12,7),box(x-10,89,20,4,'cu')]
    a += [box(50,deck,370,177-deck,'diel'),
          box(50,177,370,27,'glass' if glasscore else 'core'),box(50,204,370,15,'diel')]
    if inter:
        mat={'Silicon interposer':'si','Organic interposer':'diel','Glass interposer':'glass'}[kind]
        a += [box(67,93,324,25,mat),box(67,93,324,10,'diel'),box(67,115,324,3,'diel')]
        if mat=='si': a.append(box(145,93,12,25,'bg'))
        a += [box(147,93,8,25,'cu'),box(96,93,60,4,'cu'),box(145,118,12,4,'cu'),
              ball(151,122,12,8),box(142,134,18,4,'cu'),label(425,111,kind,13)]
        start=151
    else: start=101
    if bridge:
        a += [box(150,98,155,19,'si'),box(150,98,155,6,'diel'),label(425,114,'Local Si bridge',13)]
    route_y=100 if inter or bridge else 112
    if two:
        points=f'161,92 161,{route_y} 286,{route_y} 286,92'
        a += [line(points,PALETTE['cu'],6)]
    via=f'{start},{deck} {start},{deck+10} 76,{deck+10} 76,210 64,210 64,219'
    a += [line(via,PALETTE['cu'],7),box(68,174,16,4,'cu'),box(68,203,16,4,'cu')]
    for x in [64,156,248,340,406]:
        a += [box(x-10,217,20,4,'cu'),ball(x,221,17,10),box(x-12,238,24,4,'cu')]
    a += [box(38,242,395,17,'core'),box(57,242,90,4,'cu'),label(438,64,'Silicon die'),
          label(425,157,'Build-up'),label(425,197,'Glass core' if glasscore else 'Organic core'),
          label(440,234,'BGA'),label(440,257,'PCB')]
    board='101,73 101,95 151,95 151,137 ' if inter else '101,73 '
    board+=via+' 64,244 145,244'
    nets=[(board,'#12568b')]
    if two: nets.append((f'161,73 161,{route_y} 286,{route_y} 286,73','#762c70'))
    export(id,kind,a,'A–A / PCB top y=242','amkor,tsmc,bridge,glass',nets)

assembly('BK01','FC-BGA',False)
for i,k in enumerate(['Package substrate','Silicon interposer','Embedded bridge','Organic interposer','Glass interposer','Glass core'],2):
    assembly(f'BK{i:02}',k)

def buildup(id,kind):
    a=[label(30,31,'SECTION B–B    /    INNER LAND',11),box(76,155,310,65,'core'),box(76,150,310,5,'cu'),box(76,220,310,5,'cu')]
    if kind=='PTH':
        a += [box(204,150,36,75,'bg'),box(204,150,5,75,'cu'),box(235,150,5,75,'cu'),label(398,190,'Plated barrel')]
    else:
        a += [box(76,115,310,35,'diel')]
        if kind!='Laminated':
            a += [box(203,115,18,35,'bg' if kind=='Blind opening' else 'cu')]
        if kind in ('Stacked','Staggered'):
            x=203 if kind=='Stacked' else 254
            a += [box(193,110,x-193+28,5,'cu'),box(76,75,310,35,'diel'),box(x,75,18,35,'cu'),box(x-9,70,36,5,'cu'),label(396,110,'Upper tier')]
        a.append(label(397,141,'Build-up film'))
    a += [label(396,211,'Laminate core'),label(77,251,kind)]
    export(id,kind,a,'B–B / target land y=150','book,ecss')

for i,k in enumerate(['PTH','Laminated','Blind opening','Stacked','Staggered']): buildup('BK08-'+str(i),k)

def routing(route,i):
    base={'Subtractive':27,'SAP':3,'mSAP':9}[route]
    top=189-base
    a=[label(28,32,'SECTION C–C    /    ACROSS TWO NETS',11),box(62,189,338,40,'diel'),label(410,215,'Dielectric')]
    # Etch resist covers retained foil in the subtractive inner-layer example.
    if route=='Subtractive':
        if i<2: a.append(box(62,top,338,base,'cu'))
        else:
            for x in (125,270): a.append(box(x+3,top,49,base,'cu'))
        if i in (1,2):
            for x in (125,270): a.append(box(x,top-13,55,13,'pr'))
    else:
        if i<4: a.append(box(62,top,338,base,'cu'))
        if i in (1,2):
            for x,w in ((62,63),(180,90),(325,75)): a.append(box(x,top-51,w,51,'pr'))
        if i>=2:
            for x in (125,270):
                cut=(3 if route=='SAP' else 6) if i==4 else 0
                a.append(box(x+cut,top-38,55-cut*2,38+(base if i==4 else 0),'cu'))
        if i==2:
            a += [line(f'68,{top+1} 148,{top+1} 148,{top-22}', '#12568b',2),label(62,89,'Cathode contact → continuous Cu → opening',13)]
    a += [label(64,253,route),label(406,184,'Copper'),label(124,120,'Net P',13),label(270,120,'Net Q',13)]
    export(f'BK09-{route}-{i}',route,a,'C–C / dielectric top y=189','glickman,book')

for route in ('Subtractive','SAP','mSAP'):
    for i in range(4 if route=='Subtractive' else 5): routing(route,i)

def vertical(material,i):
    si=material=='TSV'
    a=[label(28,32,'SECTION D–D    /    VIA AXIS',11),box(84,69,284,119 if si and i==3 else 146,'si' if si else 'glass')]
    bottom=(188 if i==3 else 193) if si else 215
    a.append(box(202,69,48,bottom-69,'bg'))
    if i>=1:
        if si:
            for x in (202,245): a.append(box(x,69,5,bottom-69,'uf'))
            if i<3: a += [box(202,bottom-5,48,5,'uf'), box(207,bottom-7,38,2,'bar')]
        for x in ((207,241) if si else (202,245)): a.append(box(x,69,4,bottom-69-(5 if si and i<3 else 0),'bar'))
    if i>=2:
        a.append(box(211 if si else 206,69,30 if si else 39,bottom-69-(5 if si and i<3 else 0),'cu'))
    if i==3:
        a += [box(191,60,70,9,'cu'),box(191,bottom,70,9,'cu')]
    a += [label(376,119,'Silicon' if si else 'Glass'),label(376,144,material),label(84,248,['Via opening','Wall coating','Cu filling','Two-sided pads'][i])]
    export(f'BK10-{material}-{i}',material,a,'D–D / front surface y=69; reveal schematic','tsv,tgv')

for material in ('TSV','TGV'):
    for i in range(4): vertical(material,i)

def joint(i):
    a=[label(26,30,'SECTION E–E    /    DIE ATTACH',11)]
    offset=22 if i==0 else (8 if i==2 else 0)
    a += [box(75,60-offset,245,30,'si'),box(155,90-offset,80,9,'cu'),box(151,99-offset,88,6,'bar'),box(167,105-offset,56,41,'cu'),box(163,146-offset,64,22,'solder'),
          box(143,171,104,13,'cu'),box(70,184,270,32,'diel'),box(144,168,102,3,'bar')]
    if i==3: a.append(box(163,165,37,3,'void'))
    for x,hit,y,t in [(235,94-offset,76-offset,'Die pad'),(239,102-offset,103-offset,'UBM'),(223,129-offset,129-offset,'Cu pillar'),(227,154-offset,154-offset,'Solder cap'),(247,175,188,'Land / finish')]:
        a += [line(f'{x},{hit} 320,{y-4} 348,{y-4}', '#708581',1),label(355,y,t)]
    a.append(label(74,250,['Before attach','Joined interface','Height deficit','Partial interface gap'][i]))
    export('BK11-'+str(i),'Cu pillar joint',a,'E–E / receiving Cu land y=171','finish,amkor,underfill')

for i in range(4): joint(i)

def surface_finish(i, name):
    a=[label(26,30,'SECTION E–E    /    RECEIVING LAND BEFORE ATTACH',11),
       box(70,186,260,30,'diel'),box(110,157,180,29,'cu'),label(370,178,'Cu land')]
    coatings=[('OSP','uf',8)] if name=='OSP' else [('Ni(P)','bar',18)]
    if name=='ENEPIG': coatings.append(('Pd','solder',8))
    if name!='OSP': coatings.append(('Au','gold',5))
    y=157
    for j,(layer,token,h) in enumerate(coatings):
        y-=h
        ordinate=143-24*j
        a += [box(110,y,180,h,token),line(f'290,{y+h/2} 335,{ordinate-4} 358,{ordinate-4}', '#708581',1),label(370,ordinate,layer)]
    a += [label(70,247,name+'  /  coating thickness exaggerated')]
    export('BK12-'+str(i),name,a,'E–E / receiving Cu land; coating detail','book,finish,enig')

for i,name in enumerate(('OSP','ENIG','ENEPIG')): surface_finish(i,name)
(ROOT/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
