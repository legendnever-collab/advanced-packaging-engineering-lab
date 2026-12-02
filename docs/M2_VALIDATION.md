# M2 검증 보고서 · 2026-12-01 KST

M1 Bundle의 bc2e5600002662978bd4cacfaed8841df57c8dc2에서 m2/rdl-sap-msap을 분기했다. 원격 확인 시 main은 b9ef2213e1ea0aafaca99975f9a574e42064b8a1이고 원격 M1 Branch는 조회되지 않았다. 로컬 검토본이다.

| 이번에 실행한 검증 | 결과 |
|---|---|
| M1 복원 후 npm ci 및 build | 기존 HTML SHA-256 ea1df6ce0f5fbc88182330723f580ea0c234db6dfb7e732fe43383b736f81de5와 일치 |
| M2 TypeScript, Knowledge 검사, Production build 및 Thermal model | 통과, 모델 6건 |
| M2 두 번 Build | f579b722a5857b63baf20793e799b7dff50d0e48f94d53122221f06595935175 일치 |
| 기존 Browser suite | Chromium 1440/390/360 px에서 146/152/152 assertions 통과. Glass deep link로 시작해 M0 계산기, Navigation, Glossary와 공정 단면 확인 |
| M1 실습 | 세 폭에서 접속층, 전후 단면, Coupon, V0 State 검사 통과 |
| M2 Standalone | 오프라인 Chromium에서 file URL 직접 실행. 세 폭에서 기본 Assembly, M1·Glass·M2 이동, Back, N2 전환 및 직접 진입, 양 Route 5단계, 이전·다음, 두 사례의 유효 조합 5개와 Post-strip 오답, 서술 입력, 가로 Overflow 검사 통과 |

기술 판독은 공통 기준면에서 확인했다. 도금은 Resist opening 안에 머물고 Strip은 Resist만 제거한다. Etch 후 Gap에 Cu가 사라지며 배선 측벽의 폭 손실을 도식화했다. Short 사례의 바닥 띠는 관찰 단계에서 미확인 물질이다. Coupon을 선택해 조성과 연속성을 확인한 뒤에만 원인 가설의 상대적 강도를 바꾼다. 사례별 모의 결과는 재현 시험 데이터가 아니다.

재현은 Node 22.12 이상에서 npm ci, npm run build 순서로 한다. Browser 검사는 Python Playwright 설치 후 CHROMIUM을 실행 파일 경로로 지정하여 tests/build-up-browser.py 및 tests/rdl-browser.py를 실행한다. M1의 기존 진입 동작과 M2의 기본 진입 변경을 분리해 검사한다.

기기 폭은 에뮬레이션이다. Android/iOS 실기기, Safari, 독립 전문가 검토 및 학습자의 자유서술 수락 평가는 미검증이다. 화면 내 서술은 세션 저장 기능이 없다. 외부 논문을 열 때는 네트워크가 필요하다.
