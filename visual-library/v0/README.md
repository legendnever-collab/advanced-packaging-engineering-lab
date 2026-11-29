# APEL V0 · Technical Illustration Library

ZIP **전체를 압축 해제**하고 `preview/index.html`을 브라우저에서 연다. 첫 화면은 A005 Glass Interposer이다. A006을 검색하면 Glass가 Package substrate 내부에 위치하는 구조와 비교할 수 있다.

- **공정 학습** — B005를 열고 재생하거나 T002에서 직전 단계와 현재 단면을 나란히 본다.
- **결함 분석** — E001에서 Normal fill과 Void를 선택하고 Highlight region으로 관찰 부위를 확인한다.
- **형상 탐색** — T003은 Taper에 따른 출구 직경, T004는 Pitch와 직경에 따른 도체 간격을 계산한다.
- **재사용** — 각 Asset 폴더에 Composite SVG, 2400 px PNG, 개별 State SVG 및 Metadata가 있다. 편집 원본 생성 코드는 source에 있다.
- **Mobile** — 파일 관리자의 ZIP 미리보기는 JavaScript와 상대 경로를 제한할 수 있다. 압축 해제한 폴더를 로컬 웹 서버로 제공할 때 Pack root에서 `python -m http.server 8000 --bind 127.0.0.1`을 실행하고 같은 기기에서 `http://127.0.0.1:8000/preview/`를 연다. 작은 화면에서는 도면을 좌우로 이동해 Legend를 읽는다.

검증 범위는 VALIDATION_REPORT.md, 다음 개발 지시문은 V1_WORK_ORDER.md에 있다.
