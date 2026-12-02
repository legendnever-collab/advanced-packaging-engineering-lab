# Advanced Packaging Engineering Lab · M0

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
