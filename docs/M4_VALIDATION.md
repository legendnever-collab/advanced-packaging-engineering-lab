# M4 검토 기록
원격 main b9ef221과 M3 검토 Commit 3bae321의 로컬 Merge는 a6e6fd6이다. 두 부모를 보존했다. 원격 게시 자동 승인 검토에서 Public 저장소에 코드 공개 승인이 필요해 Push가 차단되었다.
M3 재빌드 후 M0–M3 회귀를 실행했다. M4 HTML에서는 Assembly와 M3에서 진입해 UBM부터 Underfill까지 11개 State를 비교한다. 도금과 조립은 기준면 전환을 명시한다. 선택한 하부 Joint에 대한 Cu pillar 적용 여부는 제품별 미확인 조건이다.
D003-01~07 및 D005-01~04 원본 SVG의 ID와 공정 표제를 대조했다. 기술 출처는 화면에 연결한 IMAPS Cu pillar-cap plating flow 및 Amkor TCNCP 열 모델 사례다. 모의 관찰은 교육용이며 실제 Coupon 데이터는 없다.
Node 24 production build, TypeScript·Knowledge 검사, 열팽창 모델 6건 통과. Chromium 오프라인에서 1440/390/360 px로 M0–M4를 실행했다. M0 assertion 수는 각각 146/152/152. M4에서 두 진입 계면, 11개 State의 SVG decode, 두 가설의 수락과 오답, 가로 Overflow 및 JS 오류를 확인했다. 모바일 실기기·Safari·독립 기술 검토는 미실시다.
재현은 npm ci, npm run build 후 Python Playwright로 tests/*-browser.py를 실행한다. CHROMIUM 환경변수에 브라우저 바이너리 경로를 지정한다.
