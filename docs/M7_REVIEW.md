# M7 · 지지를 보강했는데 왜 Open이 남았을까?

2026-12-04 KST. 원격 main 73f18a38c11ab941ea4b8fb0bd260f13e993ee47과 열린 PR #3 및 #4를 확인했다. M6 PR #4의 db6e4dbce25fb4c681334a19c2ac93e67da7d774를 기준으로 개발했다. M6 재빌드와 기존 검토 HTML의 SHA-256이 0dc79262e1d3d3e1b0c183c8880b6bfdb3ad1e9856ef861d4b86061a7f539d4c로 일치했다.

## 9장 검토 순서

1. 강의 홈에서 09 또는 8장 다음 장으로 이동한다. 지지 A와 Cu 표면 이력 B를 교차한다. 10분당 간헐 Open 횟수의 첫 예에서는 외곽 지지를 추가하면 질소 보관군에서 평균 5회, 공기 노출군에서 1회 줄어든다. 두 변화량의 차이는 4회이고 ±1 코딩의 요인효과 AB는 그 절반인 2회다.
2. ‘효과 역전’을 선택한다. 두 군에서 각각 −5회와 +5회로 평균 주효과가 0이 된다. Gap과 미젖음 징후를 바꿔 보며 기계적 접촉과 계면 젖음을 구별하기 위해 필요한 추가 관찰을 설명한다.
3. Lot 2에서 신호 결측을 선택한다. 전기 응답의 균형 대비를 보류하고 Gap과 단면은 유지한다. 원기록 재판독으로 같은 ID의 관찰을 복구해도 Coupon 수는 24개다. 미복구 시 0으로 대체하지 않는다.
4. 배정을 바꿔 각 Lot의 네 조합에 독립 Coupon이 두 개씩 남는지 확인한다. CSV의 coupon과 run은 각각 시편과 실행 순서다. TXT에는 현재 해석과 시험 조건을 기록한다. 마지막 CPO 단면에서 전기·광학·열 경로를 바꿔 다음 시험에서 동시에 관찰할 응답을 고른다.

## 근거와 해석 한계

[자료 6건과 적용 범위](../content/book/doe.ts)에 Penn State 실험 단위·요인 효과·Split-plot, NIST 블록 설계, Králová 외의 Cu 보관과 젖음 연구 공개 초록 및 Highlights, imec 광결합 자료를 연결했다. 개별 Coupon에 처리를 독립 배정할 수 있다고 가정했다. 한 번에 여러 시편을 처리한다면 독립 처리 단위와 오차항을 다시 정한다.

[계산 모델](../src/models/doe.ts)의 모든 수치는 가상 예시다. 배정을 바꿔도 정해 둔 조합별 반응은 유지된다. 단면 징후는 이진 관찰의 비율이고 그 차이는 %p로 표시한다. 이 실습은 원 척도의 기술통계만 다룬다. 신뢰구간, 원인 확정, 공정 조건 추천, 양산 판정이나 CPO 손실 예측에는 사용할 수 없다.

## 재현 및 시험

- Node 24.22.3에서 npm ci와 npm run build를 실행했다. TypeScript, 콘텐츠 검사와 모델 시험 27건을 통과했다. 단일 파일 번들의 크기 경고가 남는다.
- Python Playwright에 CHROMIUM 실행 경로를 지정해 tests/*-browser.py 10종을 통과했다. Linux Chromium의 1440·390·360 px에서 9장 탐색, 사례와 응답 전환, Lot, 결측과 복구, 확대, 다운로드 및 이전 강의 연결을 확인했다. 실물 모바일과 사내 Edge 정책은 미검증이다.
- python scripts/export-doe.py로 [V7](../illustrations/doe/manifest.json) DE01–DE03의 상태 12개를 편집용 SVG와 폭 1920 px PNG로 내보냈다. 압축을 풀고 오프라인 Gallery 12개를 확인했다. Template, 모델, 명세, 참고 자료를 포함한다.
- 실행 ZIP은 review의 두 HTML, content/book/coupon-example.csv의 사본 APEL_Coupon_Example.csv와 9장 초기 상태에서 저장한 APEL_M7_Coupons.csv, APEL_M7_Plan.txt로 구성했다. 앞의 CSV는 좌표 대조용이고 뒤의 CSV는 DOE 분석용이다. 별도 폴더에 풀어 file과 로컬 HTTP로 안내문 링크 5개 및 효과 역전을 확인했다. 인쇄 안내는 A4 한 페이지다.
- 실행 HTML과 ZIP 내부 HTML의 SHA-256은 2651e931fe38bc3e4207a44cf37a71e274a477b3d1cf87e333976d7641d0d6ea다.

## 다음 M8 실행 지시문

원격 main과 M5–M7 PR 관계를 확인하고 M7이 포함된 최신 기준에서 시작한다. 동일한 가상 연산·메모리·광 I/O 요구로 Chiplet, HBM, CPO를 배치한 2.5D와 3D 후보를 비교한다. 전기 경로, 열 배출, Warpage와 광정렬의 상충 조건을 단면에서 짚고, 8장 검사와 9장 DOE로 후보를 기각하거나 추가 검증할 조건을 기록하는 Decision Review를 구현한다. 공개 출처와 예시를 구분하고 V8 도면, M0–M7 회귀 결과와 오프라인 실행본을 제출한다.
