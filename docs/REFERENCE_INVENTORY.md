# Reference Inventory · M0

두 첨부 교재의 목차와 관련 본문을 직접 읽었다. 교재 뷰어의 PDF 쪽수와 인쇄 쪽수를 구분했다. [Reference 데이터](../content/references.json)는 2026-11-29 기준 13건이다.

## 교재에서 확보한 지식

| 확인 위치 | 내용 | M0 적용 |
| --- | --- | --- |
| 2025 교재, 목차 PDF p. 2, 조사 범위 PDF p. 4 | Package types, 요소, Substrate·Interposer, Bonding·Assembly·Test·Reliability 순서. 조사는 2024년 중반까지다. | Architecture에서 공정과 Reliability로 연결한다. 이후 기술은 외부 출처로 보완한다. |
| 2025 교재, 인쇄 pp. 19–22, PDF pp. 10–12 | Substrate의 Core, Build-up, Via, Routing의 역할 | PCB와 FC-BGA가 같은 Assembly 내에서 공존하므로 각 단면의 연결 상대와 접속 계층을 표시한다. |
| 2025 교재, 인쇄 pp. 23–27, PDF pp. 12–14 | Chip·Substrate·PCB와 Interposer의 구분, Silicon·Glass·Organic 비교 | Glass Interposer의 하부 접합과 Glass Core Substrate의 직접 Build-up을 구분한다. |
| 2025 교재, 인쇄 pp. 34–35, 40–41, 53–54, PDF pp. 18, 21, 27–28 | Cu Pillar와 Solder 단면, Interposer Assembly, 열팽창 차이에 따른 접속부 손상 | Bump와 TGV를 각각 다른 계층의 접속부로 다룬다. |
| 2009 교재 목차, PDF pp. 6–7 | Ch. 1–6은 3D·접속·접합·Thin die, Ch. 7–9는 기판·Underfill, Ch. 10–19는 재료 및 응용 | D. Lu와 C. P. Wong이 편집했고 R. Chanchani는 Ch. 1 저자다. |
| 2009 교재, Ch. 7 §§7.1.1, 7.3, 7.3.4, 7.5.4, 인쇄 pp. 244–259 중 관련 절, PDF pp. 254–269 | Organic FC-BGA Build-up과 HDI Blind via 청정도·형상·무전해 Cu 연속성, 저열팽창 Dielectric Trade-off | Organic Via와 TGV의 기능은 비교하되 오래된 설계 치수의 최신 양산 적용은 별도로 검증한다. |
| 2009 교재, Ch. 8 §8.1.1, 인쇄 pp. 274–277, PDF pp. 284–287 | Laminate core의 Resin과 열적·전기적 물성 및 가공성 | 후속 M1에서는 Resin과 Reinforcement를 구분하고 Tg가 다른 재료를 비교할 때 측정 온도를 표시한다. |
| 2009 교재, Ch. 9 §§9.1–9.2, 인쇄 pp. 308–310, PDF pp. 318–320 | Si–organic 계면의 CTE 차이 및 Underfill의 하중 분담 | 구속 변형과 자유 열팽창이 다르다. Glass TGV 응력에는 해당 재료와 시험에 맞는 별도 모델을 쓴다. |

## 외부 Reference Register

| ID · 자료 | 확인 위치 | 적용 범위 및 한계 |
| --- | --- | --- |
| `ref-lg` · [LG이노텍 패키지솔루션 · Package Substrate](https://www.lginnotek.com/product/ss/01/list.do?locale=ko) | 제품정보 → 패키지솔루션 → Package Substrate → 주요제품·핵심기술. 2026-11-29 열람. | 공식 FC-BGA 제품 분류와 Package Substrate 제품군의 미세 Pattern·Via 가공, Coreless, Cu Post를 확인한다. 제품군 단위 공개 설명이다. 특정 FC-BGA의 적층 상세나 TGV Recipe·수율은 해당 자료로 확인할 수 없다. |
| `ref-lg-news` · [LG이노텍 KPCA Show 2025 · Cu-Post 공개](https://www.lginnotek.com/news/pressView.do?idx=6554&locale=ko) | LG이노텍 뉴스룸, 2025년 KPCA Show 전시 보도. 모바일 기판 Cu-Post 설명 문단. | 기판과 Mainboard를 연결하는 Cu-Post와 Solder Ball의 공개 사례다. Die-side Microbump의 적층이나 Glass Via의 도금 조건은 별도 검증 대상이다. |
| `ref-kpca` · [KPCA Show 2026 · 첨단기술 발표회](https://kpcashow.com/m/kor/seminar.asp) | 2026년 9월 9–11일 행사. 하이쎄미코 및 테라비트 솔루션즈 발표. | TGV 금속화 평가 및 PCB Impedance Coupon 자동 측정이 업계 발표 주제였음을 확인한다. 공식 행사 일정은 실제 시험 결과 또는 장비 성능을 검증하지 않는다. |
| `ref-kpca-program` · [KPCA 교육 사업(안) · PCB 공정 이해](https://www.kpca.or.kr/file/KPCA_Program.pdf) | ‘신입사원을 위한 OJT 교육’ 2020년 기획 항목, 교육내용. | 내층·적층·드릴·도금·회로 형성·표면 처리·최종 검사 등 PCB 공정의 학습 순서를 참고한다. 교육 기획안이다. 생산 승인 기준으로 해석할 수 없다. |
| `ref-ectc` · [Adhesion Layer Influence on Thermomechanical Reliability of Electroplated Copper Through-Glass Via (TGV)](https://doi.org/10.1109/ECTC51529.2024.00304) | J. Yang et al., ECTC 2024, pp. 1820–1825. 저자 소속 대학 공개 초록. | Optical Profilometry와 2D DIC를 적용했다. 해당 시편에서 Adhesion layer 도입 후 Cu 돌출 소성변형은 줄고 주변 Glass 최대 면내 변위는 커졌다. 시험 구조별 결과다. 돌출과 면내 변위를 구분하며 임계 응력과 파손 확률은 이 자료로 정할 수 없다. |
| `ref-tgv` · [Process Integration and Reliability Challenges of Through-Glass Vias for Glass-Based Advanced Packaging: A Focused Review](https://www.mdpi.com/2072-666X/17/6/720) | Micromachines 17, 720. §§2–3 및 후속 Filling·Reliability 논의. | Via 가공에 따른 Taper·Wall roughness가 Seed, Cu filling과 결함 검사에 미치는 영향을 종합한다. 복수 공정의 문헌 종합이다. Glass 조성, Via 형상, 장비를 특정한 정량값에는 원 논문이 필요하다. |
| `ref-sle` · [The Effects of Etchant on via Hole Taper Angle and Selectivity in Selective Laser Etching](https://doi.org/10.3390/mi15030320) | Kim et al., Micromachines 15, 320. 장치, Etchant 비교 및 Via 형상 결과. | Laser modification 뒤 Etchant에 따른 Via taper와 Selectivity를 비교했다. 논문의 Glass 및 Laser 조건에 해당하며 Panel 전체로 확장하려면 추가 검증이 필요하다. |
| `ref-fill` · [Communication—Defect-Free Filling of High Aspect Ratio Through Vias in Ultrathin Glass](https://doi.org/10.1149/2.0181901jes) | Journal of The Electrochemical Society 166(1), D3155–D3157. 공개 초록과 서지. | 초박형 Glass의 Seed 준비와 DC Cu filling을 조합한 실험 사례다. 다른 형상이나 재료에서 발생하는 결함률을 예측할 수 없다. |
| `ref-plating` · [Through glass via (TGV) copper metallization and its microstructure modification](https://doi.org/10.1016/j.jmrt.2024.06.137) | Journal of Materials Research and Technology 31, 1008–1016. 공개 초록, 단일·다단 Direct Current 비교. | FEA와 EBSD로 TGV의 Cu 분포·도금 균일도·미세조직의 관계를 조사했다. 해당 실험의 결과다. 생산용 전류 설정은 장비별로 검증해야 한다. |
| `ref-thermal` · [University Physics, Volume 2 · Thermal Expansion](https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion) | OpenStax, §1.3, Linear Thermal Expansion. | 두 자유 시편의 ΔL/L₀ = αΔT를 각각 적용해 Δε = (αCu − αGlass)ΔT를 얻는다. 등방성, 일정하거나 구간 평균인 α, 균일 온도, 작은 변형을 가정한다. 구속된 TGV의 응력·수명은 계산 범위 밖이다. |
| `ref-cmp` · [Silicon dioxide (SiO₂) solid blocking layer on through-glass via surface for efficient highly selective copper filling](https://doi.org/10.1016/j.surfin.2024.105431) | F. Yang et al., Surfaces and Interfaces 55, 105431. 공개 초록에서 양면 Overburden과 CMP 문단 확인. | TGV Cu 충전 도중 양면에 생기는 Overburden 제거에 CMP가 필요하며 이를 줄이려는 선택적 도금 접근을 연구했다. M0에서는 일반적인 Cu Overburden 제거 원리만 반영했다. 논문 자체의 Blocking layer 방식은 M0 시퀀스와 별개다. |

## 후속 검증

- 실제 Process window의 검증에는 Glass 조성·두께, Via 형상, Seed stack, 장비별 전류 및 유동 분포와 검사 분해능이 필요하다. 다른 Glass에서 Etchant 결과를 적용하려면 Selectivity와 Taper를 재측정한다.
- Reliability 승인 기준은 해당 시험체와 Qualification 문서에서 확인한다. 시험 이력·온도·반복 횟수·결함 검출한계와 표본 수를 기록한다. 본 Prototype의 DOE는 Educational Example이다.
- Calculator 입력값을 제품 설계에 적용하려면 Cu 상태와 Glass grade, α의 유효 온도 범위를 먼저 확인한다. CTE 차이로 균열 확률을 계산하지 않는다.
- Glass-Ceramic, 신규 HBM, CPO는 후속 Milestone에서 대상 재료 및 구조별 1차 근거를 추가한다.

두 교재의 원본·스캔, 기업 내부 자료와 Recipe를 패키징하지 않았다. Source 위치를 표시하고 원리를 자체 문장으로 설명했다.
