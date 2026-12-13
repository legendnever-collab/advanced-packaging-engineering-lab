"""Measurement datums, schematic and exaggerated. Regenerate from the shared palette."""
from pathlib import Path
import json
from html import escape

folder=Path(__file__).resolve().parent
colors=json.loads((folder.parent/'MATERIAL_PALETTE.json').read_text())
ink='#15353c'
red='#9b3825'
assets=[]
art=[]
def rect(x,y,w,h,material):
    art.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{colors.get(material,material)}"/>')
def path(d,fill):
    art.append(f'<path d="{d}" fill="{colors.get(fill,fill)}"/>')
def line(d,stroke=ink,dash='none'):
    art.append(f'<path d="{d}" stroke="{stroke}" stroke-width="2" stroke-dasharray="{dash}" fill="none"/>')
def label(x,y,text,color=ink):
    art.append(f'<text x="{x}" y="{y}" text-anchor="middle" font-size="16" fill="{color}">{escape(text)}</text>')
def dimension(x,y,end):
    line(f'M{x-6} {y}h12m-6 0V{end}m-6 0h12',red)
def save(kind,title,datum,caption,ref):
    key=f'MT{len(assets)+1:02}'
    source=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 230" role="img" font-family="Arial,sans-serif"><title>{escape(title)}</title><rect width="500" height="230" fill="white"/>'
    label(250,26,title)
    label(250,220,key+'   /   NTS')
    (folder/(key+'.svg')).write_text(source+''.join(art)+'</svg>\n')
    assets.append(dict(id=key,revision=1,process=kind,title=title,datum=datum,caption=caption,
                       reference=ref,file=key+'.svg',validation='Educational schematic, NTS. Independent review pending.'))
    art.clear()

for gap in (False,True):
    rect(65,62,162,120,'glass')
    rect(273,62,162,120,'glass')
    rect(65,56,168,6,'cu')
    rect(267,56,168,6,'cu')
    rect(227,62,6,120,'cu')
    rect(267,62,6,120,'cu')
    label(142,159,'Glass')
    if gap:
        rect(267,106,6,28,'white')
        line('M269 120H342',red)
        label(371,110,'Local break',red)
        label(141,97,'Continuous')
    else:
        line('M42 121H458',ink,'5 5')
        label(142,110,'Mid-depth')
        label(358,110,'Wall normal')
        line('M314 92H270m8-6-8 6 8 6',red)
    save('sputter','Seed continuity' if gap else 'Opposite wall thickness','Mid-depth, wall normal',
         '오른쪽 벽의 공백을 짚어 보세요. 평균 두께가 같아도 국부 단절이 있으면 후속 도금 전류 경로가 달라집니다. 방위각이 다른 단면과 도금 전 연속성을 대조합니다.' if gap else
         '허리 높이를 고정하고 왼쪽과 오른쪽 벽에 수직인 방향으로 각각 읽습니다. 평면 기준막 두께와 두 벽의 최솟값도 따로 기록합니다.',
         'https://www.mdpi.com/2072-666X/17/6/720')

for area in (False,True):
    rect(35,159,430,25,'glass')
    rect(35,153,430,6,'cu')
    for x,w,h in [(139,80,55),(352,50 if area else 80,88)]:
        rect(x-88,51,176,102,'pr')
        rect(x-w/2,51,w,102,'white')
        rect(x-w/2,153-h,w,h,'cu')
        dimension(x,153-h,153)
    label(251,199,'Seed top')
    line('M31 153H469',red,'5 4')
    label(139,85,'Cu')
    label(351,49,'Narrow' if area else 'More charge')
    save('plating','Equal charge, smaller area' if area else 'Equal area, unequal charge','Seed top to Cu top',
         '같은 전하량과 효율을 가정하면 석출 부피가 같습니다. 우측 개구 면적이 작아지면 높이가 커집니다. 두 패턴의 지면 수직 방향 길이는 같습니다.' if area else
         'PR 개구 면적을 고정하고 Seed 상면부터 높이를 읽습니다. 두께 차이를 전하 배분으로 해석하려면 국부 전류 효율과 실제 개구를 함께 확인합니다.',
         'https://publikationen.bibliothek.kit.edu/1000162669/151441825')
rect(40,168,420,19,'cu')
rect(40,88,420,80,'diel')
path('M178 70Q250 136 322 70Z','white')
path('M40 70H178 Q250 136 322 70 H460 V88 H328 L307 168 H193 L172 88 H40Z','cu')
line('M147 70H353',ink,'5 4')
dimension(250,70,103)
label(250,56,'Dimple depth',red)
label(251,143,'Via fill')
label(99,134,'Dielectric')
save('plating','Blind via recess','Field copper to via centre',
     '표면 Cu에서 Via 중앙까지의 깊이를 읽습니다. Pillar의 도금 높이와는 기준면이 다릅니다. 중앙 함몰만으로 내부 Void나 첨가제 부족을 확정할 수 없어 중심 단면과 충전 시간별 형상을 확인합니다.',
     'https://www.electronics.org/system/files/technical_resource/E8%26S18_02.pdf')

for residue in (False,True):
    rect(46,162,408,24,'cu')
    rect(46,65,408,97,'pr')
    path('M167 65H333L300 162H200Z','white')
    label(103,120,'PR')
    label(394,120,'PR')
    if residue:
        rect(198,153,104,9,'pr')
        line('M249 154V112',red)
        label(250,100,'Residue',red)
    else:
        line('M167 53H333M167 47V60M333 47V60',ink)
        label(108,56,'Top CD')
        line('M200 153H300M200 146V160M300 146V160',red)
        label(250,136,'Bottom CD',red)
    save('exposure','Residual resist at base' if residue else 'Tapered opening','Resist base at copper',
         '윗면에서 열린 것처럼 보여도 바닥에 PR이 이어져 있으면 Seed가 노출되지 않습니다. 잔막 여부를 별도 기록하고 개구가 확인되지 않은 측정점을 평균 계산에서 보류합니다.' if residue else
         '상부 CD와 Seed가 실제로 드러난 하부 CD를 같은 절단 방향에서 읽습니다. 높이 오차와 현상 조건이 바닥 형상에 미치는 영향은 Focus–Exposure Matrix로 구분합니다.',
         'https://optoelectronics.eecs.berkeley.edu/ThesisJaione.pdf')

for erosion in (False,True):
    rect(34,83,432,102,'diel')
    if erosion:
        rect(150,83,242,30,'white')
        for x in range(160,386,40):rect(x,113,20,72,'cu')
        line('M34 83H466',ink,'6 4')
        dimension(272,83,113)
        label(268,66,'Erosion',red)
        label(85,135,'Field')
    else:
        rect(144,83,212,37,'white')
        path('M144 83Q250 155 356 83V185H144Z','cu')
        line('M105 83H395',ink,'6 4')
        dimension(250,83,119)
        label(250,68,'Dishing',red)
        label(247,163,'Copper')
    save('cmp','Array erosion' if erosion else 'Copper dishing',
         'Remote field to local dielectric' if erosion else 'Local dielectric to Cu centre',
         '멀리 떨어진 Field 절연막에서 패턴 안쪽 절연막까지의 단차를 잽니다. 배열 안에서 Cu와 절연막이 평탄해도 영역 전체가 낮아질 수 있습니다.' if erosion else
         '바로 옆 절연막 상면에서 Cu 중앙까지의 높이 차를 읽습니다. 비교할 Land의 선폭과 측정 방향을 고정하고 CMP 전 두께 지도로 초기 차이를 확인합니다.',
         'https://projects.iq.harvard.edu/files/vlassakgroup/files/16-m4-6.pdf')

for mode in ('tilt','height','wetting'):
    rect(40,172,420,19,'glass')
    for x in [105,250,395]:rect(x-38,160,76,12,'cu')
    tilt=mode=='tilt'
    path('M52 64L448 36V62L52 90Z' if tilt else 'M52 52H448V78H52Z','si')
    for i,x in enumerate([105,250,395]):
        bottom=160-(i*10 if tilt else 24 if mode=='height' and i==1 else 0)
        top=84-i*10 if tilt else 78
        rect(x-23,top-5,46,bottom-top-13,'cu')
        path(f'M{x-23} {bottom-18}h46l-10 18h-26Z' if mode=='wetting' and i==1 else
             f'M{x-23} {bottom-18}h46l5 18h-56Z','solder')
    if mode=='wetting':
        line('M263 159L300 127H371',red)
        label(325,114,'Contact',red)
    else:
        x=441 if tilt else 296
        dimension(x,140 if tilt else 136,160)
        label(x,127,'Gap',red)
    label(245,67,'Die','white')
    notes={
      'tilt':'높이가 같은 Bump가 기울어진 Die 아래에 있습니다. 양끝의 간격과 평행도를 동시에 재고 회전 후 기울기의 방향을 확인합니다.',
      'height':'Head가 평행해도 한 지점의 Bump가 낮으면 틈이 남습니다. 접합 전 높이 지도에서 같은 위치가 낮았는지 확인하고 열간 휨을 대조합니다.',
      'wetting':'중앙 접점은 맞닿아 있지만 접촉 폭이 작습니다. 이 단면은 미젖음 가설을 검토하는 예입니다. 계면 반응층, 파단면과 저항을 함께 확인해야 합니다.'
    }
    save('bonding',{'tilt':'Tilted die','height':'Low central bump','wetting':'Contact and wetting'}[mode],
         'Mating pad top',notes[mode],'https://www.ipc.org/system/files/technical_resource/E40%26S31_01%20-%20Rick%20Nichols.pdf' if mode=='wetting' else
         'https://www.besi.com/products-technology/product-details/product/9800-tc-next/')
(folder/'manifest.json').write_text(json.dumps(assets,ensure_ascii=False,indent=2)+'\n')
