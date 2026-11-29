# APEL V0 · Technical validation

**발행 상태** — 문헌 대조 및 제작자 검증을 마친 교육용 Schematic. 독립 Packaging 전문가 검토는 대기 중이다.

|항목|검증 결과|
|---|---|
|Master와 State|30 Master, 개별 State 104개. 이 중 순차 공정 64개, Failure 비교 24개(정상 기준 포함), 대안 Route 비교 8개, 단일 구조 단면 8개|
|파일|Master SVG 30 + 개별 State SVG 104 = 총 134. PNG 30개 모두 가로 2400 px. Asset Metadata 30개 및 Template entry 5개|
|무결성|SVG 전수 XML 파싱 및 파일 내 Element ID 중복 검사. 개별 State 104개 Inkscape 렌더링. PNG 디코딩 및 폭 검사. Manifest와 Metadata 내용, Reference key·관련 Asset ID·HTML 로컬 참조 경로 확인|
|시각 검토|30개 대표 상태 Contact sheet 검토. 단면 외곽 번호와 Leader를 사용해 Seed·IMC·Crack을 덮는 영역을 줄였다. 좁은 화면은 단면 자체의 최소 표시 폭과 가로 스크롤을 사용한다|
|Gallery 로직|Node.js DOM 어댑터에서 카테고리, ID 검색, Card 선택, Composite 및 104개 State 경로, 재생 Tick, 확대 처리 검사|
|Template 로직|T001 Cu 숨김·Core 숨김·분해 변환, T002 다음 단계·직전 상태 비교, T003 충전 상태·닫힌 출구와 AR, T004 음의 Clearance, T005 정상 대조 및 관심 영역 전환 확인|
|실기기 검증|Desktop·Android·iOS 브라우저의 실제 Layout, 터치, 타이머 및 로컬 폴더 접근은 미확인. 위 Controller 검사는 브라우저 렌더링 검사를 대체하지 않는다|

## Physics와 근거

- A005의 Glass는 별도 Interposer-to-substrate 접합을 갖는다. A006은 Glass 자체를 Package substrate의 Core로 두었다. A004의 Si TSV는 Liner를 포함한다. Architecture는 외부 I/O의 대표 연결을 보여주며 HBM 내부나 전체 Netlist를 검증하지 않았다.
- B005는 Via 바닥 노출, 연속 Seed, Resist 개구, 도금, Field seed 제거를 같은 기준면에서 확인했다. Seed etch와 완성 확인은 같은 형상이다. B006의 식각량과 측벽 경사는 정성 비교이다.
- C002 직접 제거와 C003 변성 후 선택 식각을 구분했다. C004의 PVD와 Electroless, C005의 Conformal과 Full fill은 대안 경로로 분류했다. C006에서 추가 Via가 이전 층 Cu에 닿는지 단면을 대조했다.
- D005는 접합 후 CUF를 적용하는 예시이다. D006은 Dielectric prebond와 Cu 접합을 구분했다. 개별 금속의 계면 반응·표면 에너지·실제 CMP recess 크기는 모델링하지 않았다.
- E의 결함 상태에는 관찰 현상, 가능한 원인과 판별 검사를 각각 연결했다. Crack 진행 방향과 Warpage 부호는 가정된 관찰면에만 적용된다.
- 두 교재와 공개 자료의 위치는 Asset별 Metadata 및 REFERENCE_REGISTER에 기록했다. 전부 독자 제작한 단면이며 회사 제품 단면 또는 비공개 공정 Recipe로 인증된 도면은 없다.

## Known limitations

2D 교육용 단면은 실제 제품 치수, 공정 허용범위, 제조 수율, 기계·전기 특성을 산출하지 않는다. T003은 직선 원추형 벽, T004는 일정 폭의 Cap을 가정한다. C004의 두께 및 계면층은 가독성을 위해 과장했다. Failure 관찰 결과는 여러 메커니즘과 양립한다. 참조 자료는 원리의 근거이며 개별 그림의 비례나 정확한 Layer 수의 측정 근거가 아니다.

Gallery·Template·SVG·PNG는 로컬 리소스를 사용한다. 외부 문헌 링크를 열 때는 네트워크가 필요하다. 독립 전문가 검토, 실제 Mobile Browser 및 M0 연동 확인은 차기 검증 항목이다.
