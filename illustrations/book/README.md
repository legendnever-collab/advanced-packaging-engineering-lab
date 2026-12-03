# Chip에서 Board까지 · Technical illustrations

Rev 1.0. 모든 도면은 Educational Example이며 치수는 SVG drawing unit이다. 원본은 동일 폴더의 Editable SVG다. 색상은 기존 Illustration Standard에서 가져왔다. Cover의 명암은 투영 면을 구분한다. 파란 파선은 Board I/O, 자주색 파선은 별개의 Die-to-Die net을 추적하는 표시다. 전류의 부호나 시간 파형을 나타내지 않는다.

| Asset | 단면·검증 기준 |
|---|---|
| BK00 | FC-BGA 분해도. 실제 간격을 측정할 수 없다. |
| BK01–BK07 | A–A, Die side up. 공통 Die pad와 PCB L1에 대해 투영된 경로를 확인한다. Full interposer에서 Feed-through와 별도 하부 Joint가 추가된다. BK07에서 TGV가 Core에 위치한다. 비참여 Net과 Return path는 생략했다. |
| BK08 | B–B, 내층 Target land 기준. PTH·Lamination·Blind opening과 두 Microvia 배치를 비교한다. |
| BK09 | C–C, 고정 Dielectric 상면의 서로 다른 두 Net. 두 개구에 접한 연속 기저 Cu가 박리까지 남고 최종 Etch 뒤 분리된다. Subtractive는 Pattern plating이 없는 내층 예다. |
| BK10 | D–D, 고정 앞면. TSV 후면이 얇아져 Cu가 드러나며 TGV는 양면이 열린 Hole에서 출발한다. Liner·Barrier/Seed를 기능별로 단순화했다. |
| BK11–BK12 | E–E, Die attach와 상대 Land 확대. BK11은 Cu pillar와 Solder cap을, BK12는 접합 전 Surface finish만 보여준다. 확대도 사이에 공통 길이 축척은 없다. |

Reference ID는 content/book/sources.ts에 연결된다. V1의 A005·A006·A011 Rev 1.0.0은 기존 Explorer에 원형으로 남겨 정밀한 Pad–Via 확대와 연계했다. 기존 Asset ID를 다른 형상에 재사용하지 않았다.

`python illustrations/book/generate.py` 및 `python illustrations/book/cover.py`로 SVG를 재생성한다. `python illustrations/book/export.py`는 Playwright Chromium을 사용해 Gallery, Editable SVG, 1800 px PNG, Manifest, Template 및 근거를 담은 `dist/Chip_to_Board_Illustrations.zip`을 만든다. `CHROMIUM`으로 로컬 Browser를 지정할 수 있다. 강의 본문에서는 Renderer가 선택한 SVG를 확대하고 Net 표시를 전환한다.

tests/book-browser.py는 모든 상태의 Render, ID·Datum 및 연결 표시를 검사한다. tests/book-connectivity.mjs는 선정 경로를 Drawing unit 간격으로 표본화해 실제 Cu·Solder 형상과 겹치는지, 두 경로가 한 단면에서 교차하는지 확인한다. 이 검사는 2D 도면 검증이다. 전기적 Sign-off와 설계 Rule 검증은 제품의 실제 3D 배선 데이터가 필요하다.
