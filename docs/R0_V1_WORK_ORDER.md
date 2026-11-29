# APEL V1 · Package Architecture 및 Product Stack-up

추천 모델 Astra Work. 시작 기준은 R0에 등록할 [V0 0.1.0](../visual-library/v0/README.md)이다. 승인된 Private `main`에서 `v1/package-stackup`을 분기한다. 로컬 작업이 필요한 경우 R0 Git Bundle의 `r0-review`를 기준으로 삼는다.

1. [원본 V1 Work Order](../visual-library/v0/V1_WORK_ORDER.md)를 적용한다. A005 Glass Interposer와 A006 Glass Core에서 Die–Board 경로, Glass의 임무, Interposer–Substrate 접합 계면을 표시한다.
2. HDI stacked/staggered, FC-BGA core/coreless, 2.5D full interposer/embedded bridge 및 Glass interposer/Glass core 구조를 공개 근거로 확인한다. 필요한 구조부터 A007 이후 ID를 배정하고 각 구조에 조립 단면과 Via–Pad 확대도를 제공한다.
3. T001의 제품별 Layer Manifest와 Net 선택을 확장한다. 연결을 강조하고 단면 밖으로 나가는 Net은 Off-plane으로 표시한다. 앱에 넘길 수 있도록 각 도면에 시작·도착 계면과 사용 조건을 기록한다.
4. V0~V1 매핑에 Asset ID, State ID, 버전, 파일 경로, Material Token, 기준면, 인용 위치, 검증 상태를 기록한다. V0 ID의 의미가 달라지는 경우 새 ID 또는 Migration을 포함한다.
5. Editable SVG, 고해상도 PNG, Interactive Template, Manifest, Preview Gallery, Technical Reference, 검증 보고서를 함께 전달한다. 구형 V0 경로와 T001·Gallery 회귀, Mobile 확대 및 도체 연속성을 시험한다.

M1에 넘길 최소 자료는 PCB/FC-BGA의 조립 계면과 Via–Pad 연결을 나타내는 Asset 목록이다. 수락 과제는 학습자가 도면에서 Die pad부터 Board까지 추적하고, A005와 A006의 접합 계면 차이를 설명하는 것이다.
