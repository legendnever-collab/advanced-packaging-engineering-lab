# M8 · Chiplet, HBM, CPO 설계 검토

2026-12-04 KST. 원격 main 73f18a38c11ab941ea4b8fb0bd260f13e993ee47과 열린 PR #3–5를 확인했다. M7 PR #5의 291a9e195bdd1bbb5e472577c2429c9bb54f5f27을 기준으로 시작했다. 재빌드한 M7 HTML은 이전 배포본과 동일했다. SHA-256은 2651e931fe38bc3e4207a44cf37a71e274a477b3d1cf87e333976d7641d0d6ea다.

## 검토자가 확인할 판단

1. 강의 홈 10, 9장 다음 장 또는 Explorer의 Engineering Decision에서 진입한다. A와 B의 HBM, Optical Engine 위치를 고정하고 Compute–I/O와 I/O–HBM을 분리해 읽는다. B의 매립 I/O에서 위쪽 방열 경로를 짚는다.
2. 기준 조립에서 B의 D2D 시간 여유는 15 ps다. 그러나 PIC 2.0 µm와 FAU 0.8 µm의 차이 1.2 µm가 w = 3.0 µm 조건에서 약 0.695 dB를 만든다. 자체 가상 추가 손실 한계 0.5 dB를 넘어 A를 먼저 검증한다. 모드 반경을 둘 다 5.0 µm로 바꾸면 두 후보가 남는다.
3. 초기화 후 지그 변경을 선택한다. A의 외곽 접점 변위와 정렬 손실이 함께 이탈한다. B는 네 조건이 맞는다. 냉각 제한에서는 정렬을 회복해도 B의 온도 이탈이 남는다.
4. FAU 기록 누락으로 바꾸고 B를 선택한다. 상대 위치와 손실을 미측정으로 남긴다. 검토자 선택과 계산상 판정을 따로 저장한다. 8장 대조 검사와 9장 Lot별 실험을 연결할 기각 조건을 정한다. 화면을 떠나기 전에 TXT를 저장한다.

## 출처와 한계

[공개 근거 7건과 사용 범위](../content/book/decision.ts)에 TSMC와 Samsung Semiconductor의 구조 설명, imec의 적층·열·광결합 자료, JEITA ED-7306 공개본, RP Photonics의 Gaussian 중첩식을 연결했다. 공개 구조에서 업체별 Recipe나 허용 기준을 유추하지 않았다.

[모델](../src/models/decision.ts)의 기록과 한계는 가상의 Glass Interposer에 배치한 기능 블록으로 만든 Educational Example이다. 선택한 조건의 가상 관측값을 읽고 광축에 수직인 상대 변위에서 정렬 추가 손실만 추정한다. 기구·열 연성 FEM, 전기 SI, 실제 광 전파, 불확도·수율·양산 승인을 계산하지 않는다. 동일 모드 반경, 평행 축, 단일 횡방향, 기본 손실 제외 조건이다.

## 실행 및 검증

- Node 24.22.3에서 npm ci와 npm run build를 실행했다. 콘텐츠 및 TypeScript 검사와 모델 32건이 통과했다. 번들 크기 경고가 있다.
- CHROMIUM에 실행 파일 경로를 지정하고 Python Playwright로 tests/*-browser.py 11종을 실행한다. Linux Chromium 1440·390·360 px의 화면 모의 시험이다. 모바일 표의 공통 최소 너비를 해제했다. Coupon 시험은 CSV 로드 완료를 확인하고 비우기 버튼을 이름으로 찾는다. 사내 Edge 정책 및 실물 휴대전화는 확인하지 않았다.
- python scripts/export-decision.py가 [DR01–03](../illustrations/decision/manifest.json)을 12쌍의 SVG 및 1920 px PNG로 만든다. python scripts/audit-illustrations.py를 포함해 실행한다. 앱 상태 181개와 visual-library V0·V1 상태 110개 중 공통 14개를 한 번씩 세면 고유 상태 ID 277개다. 공정이 갈라지기 전의 M1 두 쌍은 동일 형상이고 일부 근거는 모듈 단위로만 연결되어 있다. 클릭 상태와 별개로 독립 검증된 도면 약 300개라는 장기 목표는 남아 있다.
- 이어서 python scripts/package-m8.py로 실행 ZIP과 단독 HTML을 만든다. 압축을 푼 뒤 오프라인 파일과 로컬 HTTP에서 실행 안내 링크 6개 및 지그 변경 판정, V8 Gallery 로딩을 확인한다. 안내문 인쇄 A4 1쪽. 실행 HTML SHA-256은 4b0b2c1f6e54f63afc04742b1dd4804d0786ef4f4f07eab6d4ec6dfa11a4cdfc다.

## 다음 실행 지시문 · 통합 릴리스 검증 제안

원격 main과 M5–M8의 선행 PR 관계를 다시 확인한다. 승인된 순서대로 통합한 기준에서 1–10장과 M0–M8의 파일 실행 및 로컬 HTTP 회귀를 재현한다. 실제 Windows Edge와 모바일에서 다운로드, 화면 확대, TXT 한글 인코딩을 확인한다. V8 Catalog에서 M1 도면별 근거를 보완하고 동일 형상과 독립 검증 대상을 구분한 뒤 릴리스 기록을 남긴다.
