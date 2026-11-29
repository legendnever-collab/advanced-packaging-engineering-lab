"""Rebuild one or all M0 common-datum diagrams with Python 3 (no packages).

    python illustrations/process_template.py --stage 5
    python illustrations/process_template.py
Coordinates are drawing units. The common section is an educational example.
"""
import argparse
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent
GLASS = '#A7D5E1'
CU = '#C38C48'
ADH = '#737E8A'
DIEL = '#8EB19A'
INK = '#344b52'
TITLES = ['Incoming glass', 'Open through-glass via', 'Continuous seed', 'Cu fill and overburden', 'Planarization', 'Double-sided RDL']
NOTES = [
    ('Glass panel', 'Initial surfaces', 'Inspect material and edge condition.'),
    ('Open TGV', 'Glass sidewall', 'Selective etching opens the modified track.'),
    ('Cu seed / adhesion', 'Continuous sidewall', 'The seed joins both field surfaces to the wall.'),
    ('Cu overburden', 'Cu-filled TGV', 'Full-fill route with surface Cu remaining.'),
    ('Exposed Cu end', 'Planar glass field', 'Both faces after planarization; dishing is omitted.'),
    ('Cu redistribution', 'Build-up dielectric', 'Opened contacts land on both via ends.'),
]
# x = 68..402, y = 96..174. One via axis is shared by every state.
def rect(x, y, w, h, fill):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>'

def path(d, fill, stroke='none', width=1):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linejoin="round"/>'

def text(x, y, value, size, extra=''):
    return f'<text x="{x}" y="{y}" font-size="{size}" {extra}>{escape(value)}</text>'

def callout(number, x, y, dx, dy):
    return (path(f'M{x} {y}L{dx} {dy}', 'none', '#576c70') +
            f'<circle cx="{x}" cy="{y}" r="2" fill="{INK}"/>' +
            f'<circle cx="{dx}" cy="{dy}" r="8" fill="white" stroke="{INK}"/>' +
            text(dx, dy+3.3, str(number), 10, 'text-anchor="middle"'))

def section(stage):
    diagram = []
    if stage == 1:
        diagram.append(rect(68, 96, 334, 78, GLASS))
    else:
        diagram.extend([path('M68 96H213L222 174H68Z', GLASS), path('M259 96H402V174H250Z', GLASS)])
    if stage >= 3:
        # Adhesion/seed films remain on inclined walls in every subsequent state.
        for d in ('M213 96L222 174', 'M259 96L250 174'):
            diagram.append(path(d, 'none', ADH, 3))
        for d in ('M215 96L224 174', 'M257 96L248 174'):
            diagram.append(path(d, 'none', CU, 2))
    if stage in (3, 4):
        # Horizontal extents follow the taper at each face.
        for y, left_end, right_start in ((93,215,257), (174,224,248)):
            for x, width in ((68,left_end-68),(right_start,402-right_start)):
                diagram.extend([rect(x,y,width,3,ADH),
                                rect(x, y-1 if y==93 else y+3,width,1,CU)])
            for x in (left_end-1,right_start-1):
                diagram.append(rect(x,y-1 if y==93 else y,2,5,CU))
    if stage >= 4:
        diagram.append(path('M215 96H257L248 174H224Z',CU))
    if stage == 4:
        diagram.extend([rect(68,84,334,9,CU),rect(68,178,334,9,CU),
                        rect(214,92,44,5,CU),rect(223,173,26,6,CU)])
    if stage == 6:
        for y in (82,174):
            diagram.extend([rect(68,y,162,14,DIEL),rect(242,y,160,14,DIEL),rect(230,y,12,14,CU)])
        diagram.extend([rect(129,76,113,6,CU),rect(230,188,91,6,CU)])
    return ''.join(diagram)

TARGETS = [
    [(158,132,128,70),(314,96,344,66)], [(237,116,208,66),(254,145,305,195)],
    [(150,93,126,63),(219,130,272,68)], [(152,87,125,61),(238,139,288,66)],
    [(237,96,201,64),(331,96,361,65)], [(163,78,139,58),(289,88,327,64)],
]

def draw(stage):
    asset = f'M0-X{stage:02d}'
    a, b, note = NOTES[stage - 1]
    items = [f'<svg xmlns="http://www.w3.org/2000/svg" width="680" height="266" viewBox="0 0 680 266" role="img" aria-labelledby="title desc" font-family="DejaVu Sans, sans-serif" fill="{INK}">',
             f'<title id="title">{asset} · {TITLES[stage - 1]}</title><desc id="desc">{escape(note)} Educational section; not to scale.</desc>',
             rect(0,0,680,266,'#fbfcf8'),text(23,30,asset+'  /  '+TITLES[stage-1],18,'font-weight="600"'),
             path('M22 42H658','none','#b5c2b9'),section(stage)]
    for idx,coords in enumerate(TARGETS[stage - 1],1):
        items.append(callout(idx,*coords))
    for n,label in enumerate((a,b),1):
        y = 93+n*28
        items.extend([f'<circle cx="439" cy="{y-4}" r="8" fill="white" stroke="{INK}"/>',
                      text(439,y-1,str(n),10,'text-anchor="middle"'),text(455,y,label,13)])
    items.extend([text(24,227,note,13),text(24,249,'SECTION VIEW  /  COMMON DATUM  /  NOT TO SCALE',10,'font-weight="600"'),'</svg>'])
    return ''.join(items)

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--stage', type=int, choices=range(1,7))
    parser.add_argument('--output', type=Path, default=ROOT/'svg')
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    for i in ([args.stage] if args.stage else range(1,7)):
        (args.output/f'M0-X{i:02d}.svg').write_text(draw(i)+'\n',encoding='utf-8')
