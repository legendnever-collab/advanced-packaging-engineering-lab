# M6 · 불량 분석과 검사

2026-12-04 KST. 원격 main 73f18a38c11ab941ea4b8fb0bd260f13e993ee47, 열린 M5 PR #3의 8731841a9b9008c440c57ebb98192d5b0cc5e671을 확인했다. PR #3 기반의 후속 변경이다. 재빌드한 M5 HTML과 기존 검토본의 SHA-256은 8333163f8c32146ff04ff0bd6178536e62fcf59acd58e8e0f619dbe9fc9b08ea로 일치했다.

## 8장 검토 경로

홈의 08, 7장 다음 장 또는 #chapter/8로 이동한다. 7장 A3·B2를 유지하고 Solder–Land 국부 틈을 교육용으로 가정했다. 사용자 CSV 자료와 연결하지 않는다.

1. 초기 X–Z 중앙 단면은 가상 타원을 놓친다. 목표 중심을 통과시키면 폭 10 µm, Y–Z로 돌려 다시 중심을 통과시키면 4 µm다. 동일 형상의 두 현 길이다. 실제 시편은 한 번의 절단으로 두 면을 모두 얻을 수 없다.
2. 처음 상태에서 X-ray로 전환해 정면과 −30°를 비교한다. 관심 영역과 하부 Cu의 투영 중첩은 달라지지만 틈 자체의 검출 여부는 미판정이다. 광학계의 NA를 바꾸면 두 점 분해 간격이 달라져도 금속 뒤의 계면은 보이지 않는다.
3. SAM에서 전체 Echo를 10눈금 늦춘다. 목표 신호가 시간창 밖으로 나가면 평면도에서 사라진다. 기준면을 추적해 다시 맞추고 B2 대조점과 비교한다. 표면과 배면 Echo를 선택하는 오류도 구분한다.
4. 현재 조건의 관찰과 후속 검사 계획을 TXT로 저장한다. 전기 재현, 위치 등록, 수침 전 보존 판단과 비파괴 검사를 거쳐 잔여 시편을 배정한 뒤 절단한다.

## 적용 범위와 기술 근거

[강의 원고와 공개 자료 7건](../content/book/inspection.ts)에서 사용 위치와 한계를 확인한다. Nikon MicroscopyU와 NIST는 각각 두 점 기준과 감쇠식, Nikon은 DR과 CT, Sensors의 SAM Review Fig. 8은 시간창 기반 영상, Struers·JEOL·Thermo Fisher 자료는 시편 준비, BSE 해석, 국부 단면에 사용했다. 원문 그림과 회사 자료는 사용하지 않았다.

[모델](../src/models/inspection.ts)은 교육용 타원과 절단면 교차, 평행 투영 이동, 가상 반사 시간창, Rayleigh 근사만 계산한다. 재료별 실제 감쇠, 광학 전달함수, 음향 다중 반사, SEM 영상, 장비 검출 확률은 모델링하지 않는다. 양산 합격 기준과 불량 원인을 확정하는 용도로 쓸 수 없다.

## 재현과 검증

- Node 24.22.3에서 npm ci 및 npm run build. TypeScript·콘텐츠 검사, 모델 시험 22건 통과. 단일 번들 크기 경고가 있다.
- Python Playwright에 CHROMIUM 경로를 지정하고 tests/*-browser.py 9종 실행. Linux Chromium의 1440·390·360 px 모의 화면에서 오프라인 탐색, 이전 장과 M0–M5, Coupon 입력, A3/B2 전환, 검사 조건, 확대, 관찰 TXT를 확인했다. 실물 휴대전화와 사내 Edge 정책은 미시험이다.
- python scripts/export-inspection.py로 [V6 명세](../illustrations/inspection/manifest.json)의 FA01–04를 13개 상태로 내보낸다. 편집용 SVG, 폭 1920 px PNG, Gallery, 출처, Parametric Template과 모델을 dist/APEL_V6_Inspection.zip에 담는다.
- 실행 ZIP에는 review의 두 HTML과 content/book/coupon-example.csv를 APEL_Coupon_Example.csv로 넣는다. 압축 해제 후 file과 로컬 HTTP에서 안내문의 네 링크 및 8장 조작을 확인했다. 인쇄 안내문은 A4 한 페이지다.
- 실행 HTML SHA-256 0dc79262e1d3d3e1b0c183c8880b6bfdb3ad1e9856ef861d4b86061a7f539d4c

## 다음 M7 실행 지시문

8장 A3의 접촉 부족과 미젖음 가설을 구분하는 Virtual Process Lab을 구현한다. 지지 방식과 표면 이력을 교차한 2×2 DOE를 가상 Coupon으로 구성한다. 무작위 배정, Lot 블록, 독립 반복, 결측 및 재검 규칙을 정하고 Gap·간헐 Open·단면 관찰로 주효과와 상호작용을 해석한다. 가상값과 실측을 구분하고 1–8장 및 M0–M6 오프라인 회귀, 실행 ZIP, V7 연계 도면을 제출한다.
