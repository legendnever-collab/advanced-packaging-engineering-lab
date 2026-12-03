# Glass Interposer 실무 강의 검토 기록

2026-12-03 조사. 원격 main b9ef2213e1ea0aafaca99975f9a574e42064b8a1 위의 열린 #1 HEAD 7f7a7fe532949c20ef8c7523cb61ec2fc7cdf482 에서 분기했다. #1을 먼저 검토한다. 별도의 회사 Recipe, 실측값, 교재 그림을 반입하지 않았다.

## 읽는 순서와 범위

- 홈에서 4장 → Glass 실무 강의 → TGV와 윗면 SAP, 5장 → B면과 Land, 6장 → Die Wafer, 접합 및 Open 순으로 읽는다. 본문에서 각 공정을 눌러 단면과 장비를 보고 어느 장에서나 전 단계를 선택할 수 있다.
- GX01·04의 Filled TGV는 같은 Net을 위·아래로 잇는다. GX01에서 상면의 오른쪽 짧은 선은 절연 확인용 이웃 Net이다. 접합 후 회색 계면은 반응층을 단순화했다. GX02의 h는 상대적인 Pad 간격이다. GX03은 A1 기준으로 3개 Map을 정합하고 B2와 선택 지점을 대조한다. GX04의 붉은 원은 공정 위치다. 하부 Substrate는 위치 참조용이다.
- 공정 카드와 측정 예시는 Educational Example, 결함 가설은 Research Hypothesis다. 내재화 분담과 Demo 우선순위는 기술 판단이다. 전기 검사로 모든 접점이 개별 식별된다고 가정하지 않는다. A3는 독립 Chain의 위치다.
- 39건에는 상용 후보, 장비군, 초기 세대 가격과 라인 사례가 섞여 있다. 사양·구성은 content/book/practical.ts에서 content/book/machineLinks.json의 원문으로 연결한다. 공개 자료 노출은 신품 주문 가능 여부나 양산 적합성의 증거가 아니다.

## 가격과 검수

| 출처 | 시점과 금액 | 공개 범위 |
|---|---|---|
| [프로윈 M150](https://gbrems.gbtp.or.kr/equip/equipDetail/10819) | 2023-10-30 · 42,779,000원 | 연구용 Mask aligner 등록 취득가 |
| [Hitachi FT110A](https://gbrems.gbtp.or.kr/equip/equipDetail/9229) | 2022-08-31 · 120,000,000원 | XRF 등록 취득가 |
| [Finetech pico ama](https://gbrems.gbtp.or.kr/equip/equipDetail/73695) | 2026-02-05 · 254,225,200원 | 금오공대 등록 취득가 |
| [Besi Investor Day 발언록](https://stockanalysis.com/quote/ams/BESI/transcripts/203701-investor-day-2024/) | 2024 · €1.5–2.5 million | 1세대 Hybrid 시스템 옵션별 범위 |

각 건은 장비 단위다. 세금·교육·설치 포함 여부 및 상세 옵션 미확인. 환산하지 않았다. 현행 장비·라인 가격, 신품 판매와 후속 모델 관계, Glass Carrier, Resist 창과 최종 Cu L/S, 접합 후 Overlay·UPH는 실제 RFQ 및 Demo가 필요하다. RFQ 편집본은 사용자가 TXT를 저장해야 유지된다.

## 재현과 검증

Node 24.22.3, Linux, Python Playwright, Chromium 158.0.8127.0. npm ci 후 npm run build를 실행한다. CHROMIUM을 브라우저 실행 경로로 두고 tests 디렉터리의 *-browser.py를 각각 실행한다. 배포본은 dist/Chip_to_Board.html을 review에 복사했다.

- TypeScript, 콘텐츠 검사, 모델 6건 및 Vite 빌드 통과. Vite의 큰 번들 경고가 남아 있다.
- 1440/390/360 px에서 6장 순회·직접 이동, 기존 SVG 41상태, Explorer 링크, M0–4 회귀 통과. M0의 기존 브라우저 검사는 rdl-browser.py가 함께 실행한다.
- 네트워크 차단 file 모드에서 17개 전후 상태 연속성, 장비·검사 클릭, 39건 목록, 가격 4건, 6종 접합 단면, Map 좌표 동기화, 가설 전환, RFQ 저장 통과. 별도 장비 실측이나 시뮬레이션 검증은 하지 않았다.
- python scripts/export-practical.py로 dist/practical-gallery에 편집용 SVG와 고해상도 PNG 43쌍, Gallery, Manifest를 재생성했다. 원본은 illustrations/practical에 있다.
- 배포 ZIP을 임시 경로에 풀고 START_HERE.html의 A4 인쇄 1페이지, 강의 실행 및 6장 장비 열기를 오프라인과 로컬 HTTP에서 확인했다. 실제 사내망·사내 Edge 정책과 물리 휴대폰은 미시험이다.

## 다음 확장 지시문

승인된 비식별 Coupon CSV를 로컬에서만 처리하는 입력기를 추가한다. 단위·좌표계·뒤집기 축·기준면·누락점과 측정 불확도를 검증하고 동일 ID의 도통, 높이, 열간 Gap, 절단면을 함께 표시한다. 데이터가 없거나 조건이 다르면 미판정으로 남기고 현재 가상 사례와 분리한다. 외부 통신 차단 상태에서 회귀 테스트한다.
