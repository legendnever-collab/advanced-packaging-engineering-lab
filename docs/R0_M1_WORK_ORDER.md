# APEL M1 · PCB/HDI 및 FC-BGA Build-up

추천 모델 Astra Work. 시작 기준은 R0에서 확인한 M0–V0 기준선이다. 승인된 Private `main`에서 `m1/pcb-hdi-fcbga`를 분기한다. 로컬 작업이 필요한 경우 R0 Git Bundle의 `r0-review`를 기준으로 삼는다.

1. [기존 M1 Brief](M1_BRIEF.md)의 교재 범위와 공개 1차 자료를 확인한다. M0 테스트 및 HTML SHA를 재현해 회귀 기준으로 기록한다.
2. Die–FC-BGA–PCB Assembly에서 PTH와 Blind microvia의 시작층·도착층을 선택하면 연결을 강조한다. PCB와 FC-BGA의 Core, Lamination, Hole formation, Desmear, Metallization, Build-up을 실제 전후 단면으로 비교한다.
3. V0에서 A001/A002/A003와 B002/B003/B004를 먼저 검토한다. 각 State가 나타내는 기판·가공 Route와 기준면을 확인한다. PTH와 Blind의 실제 접속 끝점을 별도 도면으로 표시한다. `ASSET_MANIFEST.json` 기준으로 채택한 ID와 버전을 기록한다.
4. 전기적 Open을 예로, Desmear 잔류와 Seed 불연속을 구별할 위치·Coupon·시험을 선택하게 한다. 조명이나 Sectioning에 의한 판독 오차, 초기 미검출 한계와 반증 조건을 포함한다. 공개 근거와 교육 예시를 구분한다.
5. V1 Workstream이 먼저 낸 도면은 경로·ID·검증 표를 보고 채택한다. V1 일정을 기다릴 필요가 없는 기존 V0 State를 우선 사용할 수 있다. M0 도면·URL·계산기 회귀, Desktop/Mobile Browser, Standalone HTML 재현을 보고한다.

수락 과제는 사용자가 단면에서 PTH와 Blind microvia의 접속층을 지정하고, Open이 났을 때 다음 Coupon과 검사 위치를 선택해 어떤 가설을 배제할 수 있는지 설명하는 것이다.
