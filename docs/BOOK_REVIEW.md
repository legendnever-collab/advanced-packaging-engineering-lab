# 《Chip에서 Board까지》 검토 기록

## 기준과 인수

시작 시 원격 main은 b9ef2213e1ea0aafaca99975f9a574e42064b8a1, 열린 PR은 0건이었다. M4 Review ZIP의 SHA256SUMS와 Bundle을 대조했다. M1 bc2e560, M2 4976731, M3 3bae321 및 통합 a6e6fd6, M4 76a5ac82dfa6cfef02a21f47b8209741b7570623을 확인했다. M4의 전체 Tree e382d64e6bcf9032f3a335f3f3f7bb932bf0097f를 보존한 통합 Commit을 main 위에 올렸다. 이 Commit의 원격 SHA는 beb3069abf17648a368a0c36e8bb5755dd8f3d3a다. ZIP과 교재 원본은 제품 트리에 포함하지 않았다.

## 학습 경로

홈에서 1장을 열면 단일 Die FC-BGA의 Board I/O가 먼저 보인다. 두 번째 Die를 추가해 D2D Net을 독립적으로 표시할 수 있다. 2장은 같은 두 Net을 유지해 Substrate, Full interposer, Embedded bridge를 비교한다. 3장은 내층 Land, 4장은 Dielectric 표면과 Via 축을 기준으로 가공 전후를 바꾼다. 5장은 Glass TGV 출구에서 별도 하부 Joint 또는 하부 Build-up으로 이동한다. 6장은 Die pad와 상대 Land의 접합 전후, 표면 처리, 두 불량 가설의 확인 순서를 시연한다.

루트, #book, #contents, #chapter/1…6을 지원한다. 기존 #assembly와 실습 Deep link는 그대로 사용할 수 있다. 원고 아래의 단면 바로가기는 해당 상태를 선택한다. TSV·TGV 장비와 Cu plating 상세, RDL Coupon 진단, Glass 경로 추적 및 Cu pillar 공정 실습은 각 장에서 선택해 연다.

## 근거와 그림

전문 교재 Materials for Advanced Packaging의 인쇄 pp. 244, 248, 259 및 308을 검토했다. 공개 구조는 Amkor FC-BGA, Intel EMIB, TSMC CoWoS-S/R/L, ECSS의 Microvia 그림, SLP+ Fig. 3, TSV·TGV 문헌, KYOCERA LTCC 및 IPC-4556 공개 Scope 등으로 교차 확인했다. 장별 열람 위치와 적용 범위는 content/book/sources.ts에 있다. 문헌의 양산 Recipe와 승인 수치를 강의에 전용하지 않았다.

Cover 1개와 조작 가능한 단면 41개를 별도 BK ID로 만들었다. 같은 층·재료는 V0 색상 규칙을 적용한다. M4 Tree에 들어 있는 V1 A005, A006, A011 Rev 1.0.0의 6개 SVG와 adopted.json의 ID·시작/끝·Datum을 확인했다. 검토본의 Pad–Via 도체 선택 및 확대는 M3 회귀에서 다시 실행했다. BK01–BK07의 경로 표본이 금속 형상 위에 놓이는지와 두 Net의 기하학적 분리를 검사했다. 이는 2D 단면의 점검이다.

## 재현

1. Node 22.12 이상에서 npm ci, npm run build를 실행한다. 검토 대상은 dist/Chip_to_Board.html이다. review/Chip_to_Board.html은 이 Build를 복사한 실행본이다.
2. Python Playwright 및 Chromium에서 tests/book-browser.py를 실행한다. 로컬 Chromium 바이너리는 CHROMIUM으로 지정한다. 기본값은 Standalone file URL과 offline context다. BOOK_URL로 Production Build의 HTTP index.html을 지정하면 서버 경로도 검사한다.
3. tests/build-up-browser.py, tests/rdl-browser.py, tests/interposer-browser.py, tests/bonding-browser.py를 실행한다. RDL suite가 M0 Browser harness까지 포함한다. M2·M3 회귀는 새 홈에서 분리된 기존 Assembly route로 진입한다.
4. illustrations/book/export.py로 Pack을 만든다. Gallery, 1800 px PNG 42개, 수정 가능한 SVG와 생성기, Manifest·출처를 ZIP에서 확인할 수 있다.

## 검토 환경과 한계

Node 24.22.3, Vite 7.2.2, Chromium 158 headless를 사용했다. 1440/390/360 CSS px에서 홈·목차·6장 연속 읽기·직접 링크와 새로고침·이전/다음·본문의 단면 바로가기·확대·각 상태·경로 전환·심화·기존 실습과 뒤로가기를 검증한다. Mobile은 Touch viewport 에뮬레이션이다. 시각 검토는 Desktop과 Mobile 화면을 렌더링해 확인했다. 모델 시험은 6건, M0 Browser assertion은 폭별 146/152/152건이다.

외부 문헌 원문에는 인터넷이 필요하다. Safari와 모바일 실기기, 독립 Packaging 전문가의 감수와 실제 학습자 이해도 평가는 후속 검토 대상이다. 그림에는 실제 공정 치수와 검사 측정치를 넣지 않았다. Vite가 경고하는 500 kB 이상의 JS Chunk에는 오프라인 실습용 SVG와 React 런타임이 함께 들어 있다.

## 다음 확장 지시문

같은 Die pad와 PCB land를 고정하고 신호의 Return path를 한 쌍 더 그려라. Reference plane이 연속인 경우와 Via transition에서 Return via가 멀어진 경우를 같은 단면에서 비교하라. 관찰할 Loop area, 측정할 TDR 위치, 다른 원인을 구분할 Coupon을 교수자가 순서대로 설명하라. 모델·근사식의 적용 조건과 문헌 근거를 밝히고 기존 여섯 장 및 Explorer 회귀를 통과한 뒤 하나의 검토 PR로 인도하라.
