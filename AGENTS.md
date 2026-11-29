# Advanced Packaging Engineering Lab 개발 지침

사용자는 Nanophotonics 및 Optical Engineering 경험이 있는 Packaging R&D Task Leader다. 기술 용어는 English, 설명은 한국어로 쓴다. 사용자가 단면에서 관찰한 현상을 후속 공정과 연결하고, 경쟁 가설을 구분할 실험을 선택할 수 있게 한다.

- PCB/HDI, FC-BGA, Organic/Si/Glass Interposer, Glass Core/Glass-Ceramic, TGV/TSV/RDL/SAP/mSAP, UBM/Cu Pillar/Microbump/Bonding, Materials/Reliability/Inspection, 2.5D/3D/Chiplet/HBM/CPO를 Roadmap에 따라 다룬다.
- 각 상세 공정에 목적·전후 구조·원리·장비·소재·Flow·핵심 Parameter·Window/Trade-off·기술 난제·Failure Mechanism·Inspection/Reliability·DOE/Decision·Glossary·근거를 포함한다. 학습 결과를 관찰 가능한 사용자 과제로 기록한다.
- 출처·단위·소재·조건·한계를 수치에 연결한다. Published Data, Engineering Estimation, Educational Example, Research Hypothesis의 범위를 밝힌다. 회사 공개 기술을 검증 가능한 공식 자료에서 확인한다.
- Local-first 앱의 UI·Knowledge·Diagram·Model·Test를 분리한다. GitHub를 원격 Source of Truth로 쓴다. 현재 공개 저장소에는 공개 가능한 소스와 자료만 등록한다. 사내 데이터를 추가하기 전에 저장소를 Private으로 전환하고 등록 범위를 확인한다. 원본 교재와 인증정보는 저장소에서 제외한다.
- Application M0–M8과 Illustration V0–V8을 독립 Workstream으로 관리한다. 각 그림에 안정적인 ID, 재료색, 영어 Callout, 치수와 Scale 정책을 적용한다. 동일 Sequence는 기준면, 재료, 연결을 유지한다. 직접 작성한 Vector를 우선하며 AI Raster는 보조 장비 개념도에 한정한다.
- Illustration Pack에는 Editable SVG, 고해상도 PNG, Interactive 또는 Parametric Template, Manifest, Reference, Gallery, 검증 상태를 담는다. V0는 약 30개 핵심 Master, 장기 목표는 약 300개 검증 가능한 Diagram이다. ID를 재사용할 때는 Revision과 물리적 의미를 확인한다.
- Milestone마다 기능, 근거 검증, PC/Mobile 시험, 한계, 다음 Milestone 실행 지시문을 보고한다. [Roadmap](ROADMAP.md), [Content Standard](CONTENT_STANDARD.md), [Reference Policy](REFERENCE_POLICY.md)의 변경 근거를 기록한다.
