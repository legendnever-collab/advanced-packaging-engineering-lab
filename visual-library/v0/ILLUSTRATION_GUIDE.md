# Asset 제작과 개정

1. 기존 Asset ID와 학습 질문을 조회한다. 공정 단계, 대안 Route 비교, Failure 비교 중 필요한 관찰 형태를 선정한다.
2. source/catalog.py에 대표 구조와 근거 위치를 기록한다. source/scenes.py의 Drawing에서 재료별 그룹과 고유 ID를 생성한다. 단면에서 사라지는 배선과 실제 접속 단절을 구분한다.
3. 동일 Sequence의 모든 Step에 같은 관찰면과 축을 사용한다. 제거한 층이 다음 상태에서 다시 나타나는지, Via가 Pad에 닿는지, 노출 Seed 제거 후 배선이 분리되는지 검사한다.
4. Python 3와 Inkscape CLI 환경에서 Pack root의 `python source/build.py`로 원본 기반 SVG·PNG·Metadata·Manifest·Preview catalog를 재생성한다. 수정한 SVG와 원본 생성 코드의 차이를 해소한다.
5. 전체 Composite와 개별 State를 검토한다. 검토자, 범위, Revision을 기록한 경우에만 Expert-reviewed 상태로 개정한다.
