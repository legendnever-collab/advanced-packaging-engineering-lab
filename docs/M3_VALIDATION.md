# M3 검토 기록 · 2026-12-01 KST

M2 Review ZIP의 SHA256SUMS 2건과 Bundle을 검증했다. 기준 Commit은 497673109c2296f6f4c2fcd1b5709f4a282407dd, 원격 Public main은 b9ef2213e1ea0aafaca99975f9a574e42064b8a1이다. 로컬 m3/review에서 작업했다.

## 재현과 기능

Node 24, npm ci, npm run build로 M2 HTML을 재현했다. SHA-256은 f579b722a5857b63baf20793e799b7dff50d0e48f94d53122221f06595935175이다. M2와 M3 HTML에서 기존 Chromium 회귀를 수행했다. 1440/390/360 px의 M0 assertion 수는 각각 146/152/152다. 같은 세 폭에서 M1과 M2 실습을 실행했다. TypeScript·Knowledge 검사와 Thermal model 6건을 통과했다.

M3의 진입점은 Assembly의 M3 링크와 #interposer/A005다. A005, A006, A011의 조립/확대 단면, Net 도체 선택, 계면 수와 서술, 구조와 추가 측정 선택을 제공한다. Viewport별 수락 절차는 tests/interposer-browser.py에 있다. 실행은 CHROMIUM을 Browser 바이너리 경로로 지정한 뒤 각 tests/*-browser.py를 Python Playwright로 실행한다.

## 그림과 근거

V1 원본 tests/connectivity.py에서 도체 접점 288건, 다른 Net 간 분리 1,428건, State 경로 120건을 검증했다. M3에 채택한 Rev 1.0.0 SVG 6개를 원본과 바이트 대조했다. A005-02/-03 및 A006-02/-03, A011-01/-02다. adopted.json에 원본 경로와 Section A–A 기준면, State별 시작/끝, 조립 Net 도체를 기록했다. 확대도는 동일한 단면에서 잘라낸 영역이다. 도체 선택 시 조립 단면에서 강조한다. 선정한 SVG만 앱에 내장했다.

Glass 구조는 V1 Reference Register와 A Review of Glass Substrate Technologies를 사용했다. Organic은 SHINKO i-THOP 통합형 사례, Glass-ceramic은 Murata LTCC 공개 자료의 재료·다층 회로 범위다. IEEE EPS PDF는 크기 제한으로 이번 작업에서 전문 재열람이 되지 않았다. 도면의 치수와 측정 실습은 교육용이며 공정 Recipe와 양산 수율을 제시하지 않는다.

## 검토 범위

오프라인 Standalone, Chromium 에뮬레이션 기준이다. 외부 문헌 원문은 네트워크가 필요하다. 자유서술은 학습자가 해설과 대조하며 실기기, Safari 및 독립 전문가 검토는 남아 있다. 다음 단계는 M4_WORK_ORDER.md에 기록했다.

최종 M3 시험에서 1440/390/360 px 모두 세 구조의 전체 Board I/O 도체 강조, 확대 SVG decode, Reference 링크 표시, 접합 수 오답·정답, 네 후보 및 네 측정 피드백, 기존 학습 링크와 Back, 가로 Overflow 및 pageerror 검사를 통과했다.
