# Project Vision

Task Leader가 완성 단면 하나에서 성급히 공정 조건을 결정하지 않도록, 관찰 → 경쟁 가설 → 구별 검사 → 다음 Split을 연결한다. 예를 들어 Laser-written waveguide에서 익숙한 Focal volume 제어는 TGV modification 이해의 출발점이다. TGV에서는 후속 식각의 관통성, 중앙부 Neck, Seed coverage까지 평가해야 한다.

| 메뉴 | 판단 질문 | M0 구현 |
| --- | --- | --- |
| Package Architecture | 신호가 어느 계면을 가로지르는가? | PCB, FC-BGA, Silicon/Glass Interposer 구조 비교 |
| Process Explorer | 이번 공정에서 무엇이 생기거나 제거됐는가? | Glass 6단계와 TGV·도금 상세 Lesson |
| Failure Analysis | 같은 증상이 다른 원인에서 생길 수 있는가? | Void와 Via 주변 Crack |
| Virtual Process Lab | 온도와 길이 변화가 자유 변형에 어떤 영향을 주는가? | Cu–Glass 모델 |
| Engineering Decision Center | 다음 관찰로 어떤 가설을 구분하는가? | 두 사례의 선택별 피드백 |
| Technology Intelligence | 자료가 실제로 어떤 주장까지 지지하는가? | 교재·기업·협회·학회·논문 자료 |

독립 React/TypeScript 앱을 Vite로 빌드한다. JSON을 빌드 시 가져오고 SVG와 계산 모델을 단일 파일에 포함한다. 해시 경로로 공정과 출처 간 이동·뒤로가기를 지원한다. 학습 입력을 서버로 전송하지 않는다. 기술 지식과 Illustration은 별도 데이터로 유지해 신규 Lesson에서 같은 도면을 재사용한다.

사용자 검토에서는 Seed 연속성 검사와 Cu 충전 경로 평가를 구분해 설명할 수 있는지 확인한다. 기능 검증과 실제 학습 성취도는 별도 결과로 기록한다.
