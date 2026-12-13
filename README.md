# Advanced Packaging Engineering Lab · Chip에서 Board까지

《Chip에서 Board까지》는 Die Pad에서 PCB까지 하나의 Net을 따라 FC-BGA, Multi-die, Build-up, 미세 배선·Via, Glass와 접합 신뢰성을 배우는 한국어 시각 강의다. 홈에서 **1장부터 바로 읽기**를 선택한다. 장별 단면 조작, 본문의 단면 바로가기, 교수자의 검사 판독과 M0–M4 Explorer를 제공한다.

4–6장에서는 가상 Glass Interposer의 17개 공정과 장비·검사, 접합 선택, 가격 근거 및 RFQ를 다룬다. [실행 안내](review/START_HERE.html)와 [실무 개정 검토 기록](docs/PRACTICAL_REVIEW.md)을 함께 제공한다.

홈 또는 6장 하단에서 **Coupon CSV 대조**(`#coupon`)를 연다. [가상 예시](content/book/coupon-example.csv)로 좌표 반전과 누락, 측정 구간을 확인한다. 로컬 입력은 승인된 비식별 CSV로 제한한다. [입력 규약과 판독 범위](docs/COUPON_REVIEW.md)

## 장비 비교 실습과 통합 배포

[실행 안내](review/START_HERE.html)에서 **장비 비교 실습**을 선택한다. 강의 홈과 각 장비 강의에서도 접근할 수 있다. 첫 사례는 Cu Plating이다. 0°에서 A3를 선택하고 180° 장비 기준으로 바꾸면 같은 설계 위치의 Stage 주소가 C1로 바뀐다. 같은 시편 좌표를 기준으로 돌려 놓으면 장비 B의 분포가 원래 모습으로 돌아간다. 하단에서 측정 단면을 선택하고 다음 시편에서 바꿀 조건을 TXT로 남긴다.

[통합 시험과 재현 절차](docs/INTEGRATED_REVIEW.md) · [회전 지도](illustrations/comparison/manifest.json) · [측정 단면](illustrations/metrology/manifest.json)

## 1–10장 심화 강의

홈의 **1–10장 심화 강의** 또는 전체 목차의 장별 심화 링크를 선택한다. 예를 들어 `#chapter/4/deep`에서는 SAP와 mSAP의 기저 Cu 제거 조건을 바꿔 보며 절연과 잔류 선폭을 함께 살펴본다. 각 장에 판서 계산 1개와 판독 사례 2개가 있다. 단면을 열어 본 뒤 **심화 강의로 돌아가기**로 복귀하고, 현재 설정과 두 사례를 TXT로 저장할 수 있다.

[통합·검증 기록](docs/DEEP_REVIEW.md) · [심화 원고와 출처](content/book/seminars.ts) · [판서 계산](src/models/blackboard.ts)

## 공정 장비 심화

홈에서 **장비 심화 · Sputter부터 Bonding까지**를 선택한다. 4장은 Cu 도금과 노광, 5장은 Sputter와 CMP, 6장은 Bonding에 연결된다. 조건을 바꿔 시편 단면과 계산 결과를 비교하고, 경쟁 가설을 구분할 시험과 제조사에 요청할 측정 항목을 TXT로 저장한다.

[장비 강의 검증 기록](docs/EQUIPMENT_REVIEW.md) · [원고와 출처](content/book/equipment.ts) · [EQ01–EQ05 명세](illustrations/equipment/manifest.json)

## M5 · 재료와 신뢰성

7장(`#chapter/7`)은 접합 직전 Glass 지지와 Gap에서 출발해 경화 후 CTE·Tg·Modulus, 흡습과 계면 손상을 설명한다. 가상 지지 시험의 결과 세 가지를 비교하고 지지·흡습·열 반복별 시험 계획을 TXT로 저장할 수 있다. [근거와 검증 기록](docs/M5_REVIEW.md) · [V5 도면 명세](illustrations/reliability/manifest.json)

## M6 · 불량 분석과 검사

8장(`#chapter/8`)에서 같은 A3와 B2를 Optical, X-ray, SAM, 단면 SEM으로 대조한다. 검사 조건을 바꾸고 시편 보존 순서와 관찰을 TXT로 저장한다. [검토 기록](docs/M6_REVIEW.md) · [V6 도면 명세](illustrations/inspection/manifest.json)

## M7 · Virtual Process Lab

9장(`#chapter/9`)에서 8장의 간헐 Open을 지지 방식과 Cu 표면 이력으로 나누어 실험한다. 3개 Lot에 배정한 가상 Coupon 24개로 효과 역전과 신호 결측을 확인하고 원자료 CSV와 시험 계획 TXT를 저장한다. [검토 기록](docs/M7_REVIEW.md) · [V7 도면 명세](illustrations/doe/manifest.json)

## M8 · Chiplet / HBM / CPO 설계 검토

10장(`#chapter/10`)에서 병렬 로직과 적층 로직의 네 경로를 비교한다. 가상 시험 이력, 초기 정렬과 모드 반경을 바꾸고 후속 검증 후보와 기각 조건을 TXT로 저장한다. [검토 기록](docs/M8_REVIEW.md) · [V8 명세](illustrations/decision/manifest.json) · [도면 교차 점검](scripts/audit-illustrations.py)

## 실행과 검증

[오프라인 실행본](review/Chip_to_Board.html)을 다운로드해 브라우저에서 연다. 전체 목차는 `#contents`, 장별 주소는 `#chapter/1`부터 `#chapter/10`이다. 기존 조립 실습은 `#assembly`로 연다. 문헌 원문 링크를 제외한 강의와 Explorer는 오프라인에서 동작한다.

Node 22.12 이상에서 `npm ci`, `npm run dev`로 개발 서버를 연다. `npm run build`는 TypeScript·콘텐츠 검사, 모델 테스트와 Production Build를 수행해 `dist/Chip_to_Board.html`을 생성한다. 아래 기존 Milestone 기록의 배포 파일명은 각 시점의 이름이다.

- 강의 원고·출처는 `content/book`, 단면 SVG·생성기는 `illustrations/book`, 화면은 `src/pages/Book.tsx`에 있다.
- [검증 기록](docs/BOOK_REVIEW.md) · [도면 명세와 PNG Pack 생성](illustrations/book/README.md)

## M0 인수 기록


**실행** — `Packaging_Lab_M0.html`을 내려받아 Chrome 또는 Edge로 연다. 앱 코드, Knowledge Data, 계산 모델, SVG는 파일 안에 들어 있다. 외부 출처를 직접 열 때만 인터넷이 필요하다. 휴대전화의 파일 미리보기가 JavaScript를 제한하면 브라우저에서 연다.

**첫 학습 경로** — Process Explorer에서 TGV Formation → Seed deposition → Cu Electroplating을 선택하고 공정 전·후 단면을 비교한다. 도금 상세 학습에서 Early-stop 단면의 역할을 확인한 뒤 Failure Analysis의 Void 사례에서 다음 검사를 선택한다. Virtual Process Lab에서는 온도 변화의 부호를 바꿔 두 자유 시편의 길이 변화량 차이를 확인한다.

## 개발 및 재현

소스 디렉터리에서 Node 22.12 이상을 사용한다. 최초 개발 의존성 설치에는 npm registry 연결이 필요하다.

```sh
npm ci
npm run dev
npm run build
```

`npm run build`는 TypeScript 검사, ID·출처·도면 연결 검사, 6개 모델 시험, Vite Build와 단일 HTML 생성을 차례로 수행한다. 실행본은 `dist/Packaging_Lab_M0.html`이다. Browser suite를 재현하려면 빌드 후 소스 루트에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행하고 `http://127.0.0.1:8000/tests/browser.html`에서 검증 실행을 누른다.

## 소스 구성

| 위치 | 역할 |
| --- | --- |
| src/pages, src/Shared.tsx | 여섯 메뉴, 용어 검색, 공통 단면 Viewer |
| content | 구조·공정·소재·Failure·Decision·Lesson·Reference·교육용 입력값 |
| illustrations | Asset Manifest, 동일 기준면 Template, Editable SVG, PNG, Gallery, 근거와 상태 |
| src/models | UI와 독립된 순수 계산 함수 |
| scripts, tests | Build, 무결성·모델·브라우저 시험 |
| docs | 교재 Chapter 분석, 외부 Reference Inventory, M0 검증과 M1 지시문 |

[Vision](PROJECT_VISION.md) · [Roadmap](ROADMAP.md) · [Knowledge Schema](KNOWLEDGE_SCHEMA.md) · [Content Standard](CONTENT_STANDARD.md) · [Reference Policy](REFERENCE_POLICY.md) · [도면 Gallery](illustrations/gallery.html)

## Git 인수

ZIP의 `M0.bundle`에서 이력을 복원하려면 압축을 푼 폴더에서 `git clone -b main M0.bundle apel-checkout`을 실행한다. 검토 기준 Tag는 `m0-review`다. 제안된 동명 GitHub 저장소의 조회 결과는 Public이므로 M0의 소스는 로컬 Git Bundle로 인수한다.

## R0 및 Technical Illustration Library

[R0 기준선 검증](docs/R0_BASELINE.md) · [V0 적용 범위](docs/R0_ASSET_COVERAGE.md) · [V0 원본 Pack](visual-library/v0/README.md) · [M1 지시문](docs/R0_M1_WORK_ORDER.md) · [V1 지시문](docs/R0_V1_WORK_ORDER.md)

## M1 · PCB/HDI 및 FC-BGA Build-up

`npm ci` 뒤 `npm run build`를 실행하면 `dist/Packaging_Lab_M1.html`이 생성된다. 앱에서 Package Architecture → M1 실습을 선택하거나 파일 URL 끝에 `#build-up`을 붙인다. [M1 검증 보고서](docs/M1_VALIDATION.md)와 [도면 Gallery](illustrations/m1/README.md)를 참조한다. 위의 M0 배포 파일명과 SHA는 m0-review 기준이다.

## M2 · 미세 배선 학습

현재 Branch에서는 `npm ci && npm run build` 후 `dist/Packaging_Lab_M2.html`을 연다. 기본 Assembly에서 FC-BGA Cu 배선을 선택한다. M1 PCB 및 Glass 사례에는 첫 화면이나 기존 Deep link로 접근한다. [검증 결과](docs/M2_VALIDATION.md), [Asset 및 Reference](docs/M2_ASSETS_REFERENCES.md), [M3 지시문](docs/M3_WORK_ORDER.md)을 참조한다.
