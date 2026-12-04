# M5 · Materials & Reliability

2026-12-04 KST. PR #1을 main에 병합하고 PR #2의 대상을 main으로 변경해 병합했다. 시작 Commit은 73f18a38c11ab941ea4b8fb0bd260f13e993ee47이다. Tree 100844296d4b6e74eff13a6159f85ea959f0b960은 기존 Coupon 검증본과 같다.

## 강의와 검토 과제

홈의 07 또는 6장 다음 장으로 들어간다. 같은 A3의 열간 Open을 접합 직전의 접촉 부족, 경화 후 수분 노출과 계면 변화, 반복 열변형의 세 가설로 분리한다. 6장 GX03과 별도의 CSV 교육 데이터는 서로 다른 사례다. 사용자 데이터는 7장에 전달하지 않는다.

- RL01에서 기준 지지와 외곽 지지를 바꾼다. 왜 Hot Warpage 하나로 접합 전 국부 Gap을 결정할 수 없는지 설명한다.
- RL02에서 20 °C, 78 °C, 100 °C를 차례로 선택한다. 공통 기준 길이 10 mm에서 두 자유 시편의 길이 차이는 각각 0, 30.595, 71.900 µm다. 전이점에서 연속인 구간 선형 적분을 사용한다. 축방향 가상 막대의 구속률을 0으로 낮추고 강성을 바꿔 본다. 두 계산은 독립이다.
- RL03에서 경화, 흡습, 재가열을 따라간다. 수분의 기계적 효과와 계면 저항 변화를 구분한다. 반사 신호가 달라졌을 때 Gate와 기준 영상을 확인한 뒤 파괴 분석을 설계한다.
- 지지 조건, 흡습 이력, 열 반복별로 대조군, 고정 조건, 측정 응답, 반증 및 미판정 조건이 담긴 계획을 저장한다. 지지 시험의 가상 결과 세 가지에서 온도 이력까지 바뀐 경우를 가려낸다.

## 출처와 제한

[자료 7건과 원문 위치](../content/book/reliability.ts)를 7장 하단에도 수록했다. SCHOTT와 Henkel의 기술자료 표를 확인했다. Henkel 3517M TDS p. 1의 경화 조건과 TMA·DMTA Tg를 구분했다. 계산에는 치수 기반 TMA Tg를 채택했다. 공개 물성의 조합은 교육용 근사다. 이 조합의 공정 적합성이나 제품 성능을 주장하지 않는다.

TA Instruments 자료와 MIT 강의는 측정법 및 막대 모델에 사용했다. PBGA 열변형과 Molding compound 흡습 연구의 공개 초록은 관찰 가능한 현상의 근거로만 썼다. Hitachi 자료는 초음파 검사 원리로 한정했다. 실제 설계에는 Lock-in 온도, 경화 수축, 점탄성, 접촉과 하중 경계, 측정 불확도, 기판 전체 적층을 확인해야 한다. 수명, 파손률, 국부 응력과 출하 적합성은 예측하지 않는다. 기밀 자료와 원문 교재를 포함하지 않는다.

## 검증과 재현

Node 24.22.3에서 npm ci 후 npm run build를 실행한다. TypeScript·콘텐츠 검사와 모델 17건 통과. 단일 번들 크기 경고가 있다. Python Playwright에서 CHROMIUM을 실행 파일로 지정하고 tests/*-browser.py를 실행한다. Linux Chromium 158.0.8127.0의 1440·390·360 px에서 오프라인 브라우저 시험 8종을 수행한다. 실제 사내망·Edge 정책이나 물리 모바일 기기는 시험하지 않았다.

python scripts/export-reliability.py는 [Parametric SVG](../illustrations/reliability/Frames.tsx)에서 RL01–03의 상태별 SVG와 1920 px PNG 9쌍, Gallery, Manifest, 참고자료, 소스가 포함된 dist/APEL_V5_Reliability.zip을 생성한다. RL01의 첫 두 상태는 Head 높이가 같고 RL03은 Glass 기준면과 접합 금속을 유지한다. 두 단면은 비축척 가상 형상이다. RL02는 선형 축을 쓴다.

실행 ZIP은 review/START_HERE.html, review/Chip_to_Board.html과 content/book/coupon-example.csv의 사본 APEL_Coupon_Example.csv로 구성한다. 재해제 후 file과 로컬 HTTP에서 안내문의 강의 홈, 7장, CSV 실습 링크를 확인했다. A4 안내문 한 페이지와 Gallery 9개 이미지 로딩을 확인했다.

HTML SHA-256 `8333163f8c32146ff04ff0bd6178536e62fcf59acd58e8e0f619dbe9fc9b08ea`

## 다음 M6 실행 지시문

7장 A3 사례에서 Optical, X-ray, SAM과 직교 단면을 동일 좌표로 연결한다. 결함 위치와 방향, 투영 중첩, Gate와 해상도, 절단면 오차를 바꿔 미검출과 결함 부재를 구분한다. 비파괴 검사부터 파괴 분석까지 시편을 보존하는 순서와 대조점을 제시한다. 가상 관찰과 공개 장비 사양을 구분하고 V6 연계 도면, 1–7장 및 M0–M5 오프라인 회귀, 검토용 실행 ZIP을 함께 제출한다.
