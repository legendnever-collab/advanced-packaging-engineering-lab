# Knowledge Schema · M0

Knowledge JSON은 UTF-8이며 UI에서 파일명이나 한글 제목 대신 안정적인 ID로 연결한다. 콘텐츠 추가 시 교차 참조와 필수 필드를 `npm run check`로 확인한다.

| Entity | 파일 | 필드와 관계 |
| --- | --- | --- |
| Architecture | knowledge.json / architectures | id, name, level, core, via, function, trade, assetId, referenceIds |
| Material | knowledge.json / materials | id, name, role. 여러 공정에서 같은 Material을 가리킬 수 있다. |
| Process | knowledge.json / steps | id, title, ko, input, output, text, gate, materialIds, referenceIds, assetId. 배열 순서는 공정 순서다. |
| Lesson | lessons.json | id는 상세 학습 대상 Process ID다. subtitle, sections[{title,text}], materialIds, failureIds, referenceIds |
| Failure | knowledge.json / failures | id, obs, mechanism, alternative, inspect, decision, processIds, referenceIds |
| Decision | knowledge.json / decisions | id, failureId, title, context, choices. 각 선택은 행동과 선택별 해설 한 쌍이다. |
| Glossary | knowledge.json / glossary | 영문명, 한글·약어, 정의, Process ID 또는 내부 페이지 경로의 네 항목 |
| Reference | references.json | id, title, kind, locator, url, scope, limit |
| Model | thermal.json | classification, source, formulaRef, 단위와 기본값을 가진 입력 배열, scope |
| Illustration | illustrations/manifest.json | id, master, family, version, title, SVG/PNG 경로, reference, locator, scale, status |

예를 들어 `proc-plate`는 `mat-cu`와 연결된다. 상세 Lesson에서 `fail-void`를 열고 `dec-void`의 선택지를 평가할 수 있다. 실험 근거는 `ref-fill`, 공정 후 단면은 `M0-X04`로 찾아간다. V0 Reference Register의 ID는 Illustration Pack 내부의 식별 공간을 유지한다.

새 상세 Lesson은 기존 Process ID로 연결한다. 공정 순서를 변경할 때 SVG 전·후 매핑과 Browser 시험을 함께 수정한다. 모델별 단위 변환은 순수 함수에만 두고 입력·출력의 단위와 가정을 함께 갱신한다. 기존 ID 변경 시 이전 링크를 처리하는 경로를 둔다.
