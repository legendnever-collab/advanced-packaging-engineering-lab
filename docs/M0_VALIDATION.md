# APEL M0 검증 보고서

**판정** · V0 도면을 연결한 M0 단일 HTML이 데스크톱 Chrome에서 세 가지 Viewport의 기능 검증을 통과했다. 사용자 검토용 로컬 실행본이다.

| 검증 대상 | 식별값 |
| --- | --- |
| 실행 파일 | Packaging_Lab_M0.html |
| SHA-256 | `9fafeba75b4804fa4f5b8e6e90538991b05430509250fa9ae0e96c01e28553e6` |
| 실행본 기준 Git tag | `m0-review` · `0a44caf500a103646e07384bff40a7ef49a4e702` |
| 최종 확인 | 2026-11-30 KST |

### 구현과 근거

네 가지 Package Architecture와 Glass 공정 6단계, TGV Formation·Cu Electroplating 각 10절의 상세 Lesson을 제공한다. Void 및 Crack 가설을 관찰 방법·판단 사례에 연결했고, Glossary 18개에서 해당 공정으로 이동한다. React/TypeScript, Content JSON, SVG, Model, Test를 분리했다.

첨부 교재 두 권의 목차와 관련 본문을 확인했다. 2025 교재 인쇄 pp. 19–27은 기판·Interposer 계층, 2009 교재 Ch. 7–9는 Build-up, 기판 재료, Underfill 및 계면 해석에 연결했다. TGV 형성·Cu 충전·열 이력·평탄화는 공개 공정 문헌과 ECTC를 보완 근거로 사용했다. LG이노텍 공식 제품 페이지와 보도, KPCA 교육안·프로그램의 확인 범위를 따로 기록했다. 13개 출처의 위치, 적용 범위와 한계는 `docs/REFERENCE_INVENTORY.md`와 `content/references.json`에 있다.

도면 20개는 V0 원본 State 14개와 Glass 기준면·Via 중심을 고정한 6개 공정 State다. 동일 공정의 입구·Seed·Cu fill·표면 제거·양면 RDL을 연속 비교한다. V0 원본과의 바이트 대조, 6개 Template 재생성, PNG 렌더링, Gallery의 정적 경로 검증 결과는 `illustrations/VALIDATION.md`에 있다.

### 브라우저 검증

실행본과 동일한 SHA-256의 HTML을 로컬 HTTP에서 열고 각 Viewport의 실제 DOM을 조작했다. Assertion 수에는 클릭 대상의 존재와 결과 확인이 함께 들어간다.

| Chrome Viewport | 최종 검증 결과 |
| --- | --- |
| 1440 × 900 | 146개 통과 |
| 390 × 844 | 152개 통과 |
| 360 × 800 | 152개 통과 |

- 여섯 메뉴, 네 Architecture, 여섯 Process State, 공정 전·후 전환, 두 상세 Lesson의 전 절과 V0 상세 그림 선택을 확인했다.
- Failure 사례와 Decision 선택별 피드백, 계산기 기본값·냉각·비정상 입력·복원, LG 공식 자료 필터를 확인했다.
- 영문·한글·무결과·빈 검색어, Glossary → 공정 → Reference 이동과 Browser Back을 확인했다. 외부 HTTP(S) Asset 요청은 0건이었다.
- 360px 폭에서 구리 충전 단계를 직접 선택해 M0-X04 단면과 Overburden 설명이 함께 바뀌는 것을 확인했다. Desktop 첫 화면에서 TGV 단면·Layer label과 메뉴 배치를 확인했다.
- V0 통합 전 초기 Prototype도 같은 세 Viewport에서 143/149/149개 검사를 통과했다. 위 표는 최종 전달 파일을 새로 검사한 결과다.

### 모델·빌드 검증

`npm run build`에서 TypeScript, 콘텐츠·Asset ID 연결, 모델 시험 6개, Vite Build와 단일 파일 생성이 통과했다. 교육 입력 Cu 17 ppm/K, Glass 4 ppm/K, ΔT +100 K, L₀ 10 mm의 독립 산술값은 (17−4)×100 = 1,300 µε, 10×1,300/1,000 = 13 µm다. 냉각 −100 K에서는 −13 µm다. CTE 동일, 온도 변화 0, 부호·길이 스케일, 비유한 값·길이 0 이하·계산 Overflow 처리도 확인했다.

### Known limitations 및 인수

Mobile 시험은 Chrome의 390/360px Viewport에서 수행했다. Android/iOS 실기기, 운영체제 파일 미리보기, Safari에서의 실행은 미검증이다. 외부 원문 링크에는 네트워크가 필요하다. 결과값은 자유 열팽창 차이이며 계면 응력이나 균열 확률의 측정값으로 사용할 수 없다. 교육용 SVG는 축척 임의이며 독립 Packaging 전문가의 검토와 사용자 학습 성취 평가는 대기 중이다.

동명의 제안 GitHub 저장소는 조회 시 Public이었다. 원격 전송·공개 배포 없이 로컬 Git bundle로 인수한다. 다음 Milestone은 PCB/HDI와 FC-BGA Build-up 및 PTH/Blind microvia의 Open 원인 구별이다. 실행 범위와 수락 시나리오는 `docs/M1_BRIEF.md`에 있다.
