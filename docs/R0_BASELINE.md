# APEL R0 · M0–V0 기준선 검증

검토일 2026-11-30 KST. 기존 M0 앱의 20개 도면 연결과 독립 V0 Pack을 대조했다. M0에서 필요한 도면의 누락·불일치가 없어 Application 코드, 콘텐츠, 계산 모델, UI 도면에 대한 수정은 0건이다.

| 항목 | 기준 |
| --- | --- |
| M0 실행본 태그 | `m0-review` → `0a44caf500a103646e07384bff40a7ef49a4e702` |
| M0 이력 끝 | `d8cabd34da5298140b27d52588488a5c13a7a25e` · 검증 문서만 추가 |
| Standalone HTML | `Packaging_Lab_M0.html` · SHA-256 `9fafeba75b4804fa4f5b8e6e90538991b05430509250fa9ae0e96c01e28553e6` |
| V0 원본 | Visual Foundation Pack 0.1.0 · 30 Master, 104 State, Template 5종 |
| M0 도면 | V0 원본 State 14개와 같은 기준면의 M0 Process State 6개 |
| V0 원본 소스 | [visual-library/v0](../visual-library/v0/README.md) · Manifest, SVG, PNG, Preview, Template, 생성 코드 |
| 실행·정합 검증 | [M0](M0_VALIDATION.md) · [통합 도면](../illustrations/VALIDATION.md) · [V0](../visual-library/v0/VALIDATION_REPORT.md) · [R0 Coverage](R0_ASSET_COVERAGE.md) |

## R0에서 다시 수행한 검증

- ZIP 내부 소스와 Git Bundle의 `main` 추적 파일 전수 대조. 태그와 이력 복원 성공.
- Node 24.22.3에서 TypeScript, Production Build, Knowledge·Asset 참조, 계산 모델 시험 6건 통과. 작업 환경에 설치된 고정 버전 의존성을 사용했다. Standalone HTML을 재생성해 전달본과 바이트 단위로 대조했다.
- Chrome의 1440 × 900, 390 × 844, 360 × 800에서 기존 Browser suite를 실행해 각각 146, 152, 152개 Assertion 통과. 메뉴, Asset Rendering, Glass Interposer 전후 6단계, Calculator, Glossary, Failure 경로를 포함한다. M0 보고서에 기록된 수치와 일치하며 R0에서 별도로 재실행했다.
- V0 SVG 14개 원본 바이트 일치. M0 6개 SVG를 Template에서 재생성해 모두 바이트 일치. 사용된 20개 SVG는 Inkscape로 렌더링했고 기존 PNG 20개를 디코딩했다. V0 Gallery 및 Template 5종의 기존 Controller 테스트를 별도로 재실행했다.
- Android/iOS 실기기, Safari, 독립 Packaging 전문가의 검토는 기존 미검증 범위다. GitHub 등록 뒤 원격 Commit·Tree·재빌드 SHA를 비교한다.

## 브랜치 운영

`main`에서 다음 두 Workstream을 독립적으로 분기한다. 기준선용 태그는 이동하지 않는다. R0 이후 변경은 각 PR에서 근거, 영향 받는 ID, 변경한 소스, 검증 결과를 기록한다.

| Workstream | 브랜치 | 변경 경계 | 합류 확인 |
| --- | --- | --- | --- |
| Application | `m1/pcb-hdi-fcbga` | UI, Knowledge, 시험과 앱용 Asset 연결 | V1에서 채택할 State ID와 버전을 PR에 적고 기존 M0 경로를 회귀 검증한다. |
| Illustration | `v1/package-stackup` | `visual-library/`의 새 버전, 도면과 Template | Asset ID, Revision, 기준면, 참고 자료와 검증 상태를 넘긴다. |
| 통합 | 각 Workstream PR을 `main`에 반영 | V1에서 승인된 State만 Application에 연결 | 바뀐 ID 경로와 단면 순서를 Browser에서 확인한다. |

현재 앱은 `illustrations/`의 승인된 사본을 빌드한다. `visual-library/v0/`는 원본 Pack 기준이며 `m0-review`에 있는 앱 사본과 바이트 대조가 가능하다. 기존 원격 README의 초기 Commit과 M0 Commit은 병합의 두 부모 계통에서 추적 가능하다. 사용자 승인에 따라 공개 가능한 R0 기준선을 Public GitHub에 등록한다. 사내 데이터를 추가하기 전에 Private 전환을 확인한다. 등록 시 최신 `main`을 확인하고 일반 fast-forward Push로 두 이력을 보존한다.
