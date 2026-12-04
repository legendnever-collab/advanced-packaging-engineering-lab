"""Cross-reference manifest IDs and state names. A state is not a unique master."""
import csv, json, hashlib
from pathlib import Path
from xml.etree import ElementTree as ET
root=Path(__file__).resolve().parents[1]
base=root/'illustrations'
out=root/'dist'/'catalog'
out.mkdir(parents=True,exist_ok=True)
rows=[]; ids=set(); names=set(); sources=set(); hashes={}; missing=[]
for manifest in sorted(base.rglob('manifest.json')):
    folder=manifest.parent
    data=json.loads(manifest.read_text())
    fixed=isinstance(data,list)
    for asset in (data if fixed else data['assets']):
        key=asset['id']
        assert key not in ids,key
        ids.add(key)
        if fixed:
            src=folder/(asset.get('svg') or asset['file'])
            sources.add(src)
            assert ET.parse(src).getroot().tag.endswith('svg'),src
            hashes.setdefault(hashlib.sha256(src.read_bytes()).hexdigest(),[]).append(key)
            refs=asset.get('reference') or asset.get('referenceIds') or ''
            if not refs:missing.append(key)
            states=['']
        else:
            src=folder/data['source']
            assert src.is_file() and (folder/data['references']).is_file()
            refs=asset.get('refs',[])
            if not refs:missing.append(key)
            states=asset['frames']
            if isinstance(states,str):
                lo,hi=map(int,states.split('–'))
                states=[f'{i:02d}' for i in range(lo,hi+1)]
        for state in states:
            name=key+'-'+state if state else key
            assert name not in names,name
            names.add(name)
            rows.append([name,key,manifest.relative_to(root),src.relative_to(root),refs or 'illustrations/m1/README.md · V0 + ABF',asset.get('datum') or asset.get('scope') or asset.get('title') or ''])
orphans=sorted(str(f.relative_to(base)) for f in set(base.rglob('*.svg'))-sources)
dups=[v for v in hashes.values() if len(v)>1]
app_count=len(rows)
reuse=[]
linked={r[0]:root/r[3] for r in rows}
visual=root/'visual-library'
external=set()
for manifest in [visual/'v0/ASSET_MANIFEST.json',visual/'v1/adopted.json']:
    data=json.loads(manifest.read_text())
    for item in (data if isinstance(data,list) else data['assets']):
        master=item.get('assetId') or item['id']
        if 'svgPath' in item:
            src=manifest.parent/item['svgPath']
            ET.parse(src)
            external.add(src)
        for state in item['states']:
            name=state['stateId']
            src=manifest.parent/state['svgPath']
            ET.parse(src)
            external.add(src)
            if name in names:
                assert name in linked and src.read_bytes()==linked[name].read_bytes(),name
                reuse.append(name)
                continue
            names.add(name)
            rows.append([name,master,manifest.relative_to(root),src.relative_to(root),item.get('reference') or item.get('refs'),state['title']])
assert external==set(visual.rglob('*.svg'))
with (out/'catalog.csv').open('w',encoding='utf-8-sig',newline='') as f:
    writer=csv.writer(f);writer.writerow(['state_id','asset_id','manifest','source','references','datum_or_scope']);writer.writerows(rows)
audit=f"""APEL V8 · 저장소 Manifest 교차 점검
illustrations 내 ID {len(ids)}개 / 상태 {app_count}개 / 정적 SVG {len(sources)}개.
visual-library의 V0·V1과 합친 고유 상태 ID {len(rows)}개. V0 Master 대표 SVG는 상태 수에서 제외.
앱에 재사용한 원본 {len(reuse)}개는 바이트 대조 후 한 번만 집계했다. {', '.join(reuse)}
각 앱 Manifest를 합쳐 ID와 상태 이름의 중복 없음. 등록된 정적 SVG의 XML과 Template·출처 파일 경로 확인.
앱 정적 SVG 중 바이트가 동일한 쌍 또는 그룹 {dups or '없음'}.
M1의 Core stock과 Patterned core는 공정 분기 전 두 Route에서 같은 형상을 공유한다.
Manifest 외 SVG {orphans or '없음'}. 표지 BK00은 강의 도면 수에서 제외한다.
개별 Manifest에 근거 키가 없는 항목 {', '.join(missing) or '없음'}. M1은 illustrations/m1/README.md에서 V0와 대조한다.
장기 목표 약 300개와 집계 단위가 다르다. 상태는 같은 그림의 표시 전환을 포함한다.
새 V8은 DR01–03의 12개 상태다. catalog.csv의 경로는 저장소 기준이며 이전 패키지 원본은 포함하지 않는다.
물리적으로 유사한 다른 도면, 공급사 성능, 전체 문헌 원문 및 독립 전문가 검토는 자동 검증 범위 밖이다.
"""
(out/'audit.txt').write_text(audit)
print(audit)
