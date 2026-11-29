# APEL R0 · V0 Asset Integration Coverage

V0 0.1.0의 모든 Master 30개와 소속 State 104개를 M0 Application Manifest, Knowledge ID, UI 선택 경로와 대조했다. 분류 기준은 M0 Application에서의 사용 여부다. 독립 V0 Catalog에서는 104개 State가 모두 등록되어 있다.

| M0 상태 | V0 State 수 | 판정 근거 |
| --- | ---: | --- |
| Integrated and Used | 14 | M0 Manifest에 등록돼 실제 경로에서 표시되며 V0 원본 SVG와 바이트 일치 |
| Registered but Not Used | 0 | M0 Manifest에는 사용 경로가 없는 ID가 없음 |
| Deferred to Future Milestone | 90 | 향후 학습과 대안 공정으로 보존 |
| Missing or Incompatible | 0 | M0 필수 경로에 누락·호환성 문제 없음 |
| Revision Required | 0 | 두 기준선의 ID·원본 대조에서 수정 필요 항목 없음 |

Master 중 8개에서 State를 사용했고 22개는 후속 Milestone 대상이다. 이 표는 Master에 속한 State를 분류한다. V0 Master Composite와 Template 5종은 독립 Library에서 열 수 있다. Deferred의 Milestone은 현 Roadmap에 따른 적용 후보다.

| V0 Master | Integrated and Used · State 및 화면 | Deferred to Future Milestone · State | 적용 후보 |
| --- | --- | --- | --- |
| `A001` Multilayer PCB | `A001-01` → `#architecture/pcb` | — | — |
| `A002` HDI PCB | — | `A002-01`, `A002-02`, `A002-03` | V1 · Package Architecture 및 Stack-up |
| `A003` FC-BGA Package | `A003-01` → `#architecture/fcbga` | — | — |
| `A004` 2.5D Silicon Interposer Package | `A004-01` → `#architecture/silicon` | — | — |
| `A005` Glass Interposer Package | `A005-01` → `#architecture/glass` | — | — |
| `A006` Glass Core Substrate | — | `A006-01` | V1 · Package Architecture 및 Stack-up |
| `B001` Copper Clad Laminate | — | `B001-01` | M1/V2 · PCB·HDI 및 FC-BGA. SAP 비교는 M2 |
| `B002` Vacuum Lamination | — | `B002-01`, `B002-02`, `B002-03` | M1/V2 · PCB·HDI 및 FC-BGA. SAP 비교는 M2 |
| `B003` Laser Microvia Formation | — | `B003-01`, `B003-02`, `B003-03` | M1/V2 · PCB·HDI 및 FC-BGA. SAP 비교는 M2 |
| `B004` Desmear and Surface Treatment | — | `B004-01`, `B004-02`, `B004-03` | M1/V2 · PCB·HDI 및 FC-BGA. SAP 비교는 M2 |
| `B005` SAP Process Sequence | — | `B005-01`, `B005-02`, `B005-03`, `B005-04`, `B005-05`, `B005-06`, `B005-07`, `B005-08`, `B005-09`, `B005-10` | M1/V2 · PCB·HDI 및 FC-BGA. SAP 비교는 M2 |
| `B006` Subtractive vs SAP vs mSAP | — | `B006-01`, `B006-02`, `B006-03` | M1/V2 · PCB·HDI 및 FC-BGA. SAP 비교는 M2 |
| `C001` Glass Material and Surface Preparation | — | `C001-01` | M3/V3 · Interposer, TGV/TSV, 대안 경로. RDL 세부 흐름은 M2 |
| `C002` Laser Direct Ablation for TGV | — | `C002-01`, `C002-02`, `C002-03` | M3/V3 · Interposer, TGV/TSV, 대안 경로. RDL 세부 흐름은 M2 |
| `C003` Laser Modification and Selective Etching | `C003-01` → `#lesson/proc-tgv`<br>`C003-02` → `#lesson/proc-tgv`<br>`C003-03` → `#lesson/proc-tgv` | — | — |
| `C004` TGV Seed Layer Formation | — | `C004-01`, `C004-02`, `C004-03` | M3/V3 · Interposer, TGV/TSV, 대안 경로. RDL 세부 흐름은 M2 |
| `C005` TGV Copper Electroplating | `C005-01` → `#lesson/proc-plate`<br>`C005-03` → `#lesson/proc-plate` | `C005-02` | M3/V3 · Interposer, TGV/TSV, 대안 경로. RDL 세부 흐름은 M2 |
| `C006` Double-sided RDL Process | — | `C006-01`, `C006-02`, `C006-03`, `C006-04`, `C006-05`, `C006-06`, `C006-07` | M3/V3 · Interposer, TGV/TSV, 대안 경로. RDL 세부 흐름은 M2 |
| `C007` Silicon TSV vs Glass TGV | — | `C007-01`, `C007-02` | M3/V3 · Interposer, TGV/TSV, 대안 경로. RDL 세부 흐름은 M2 |
| `D001` Under Bump Metallization | — | `D001-01` | M4/V4 · Bump 및 Bonding |
| `D002` C4 Solder Bump Formation | — | `D002-01`, `D002-02`, `D002-03`, `D002-04`, `D002-05`, `D002-06` | M4/V4 · Bump 및 Bonding |
| `D003` Cu Pillar Bump Formation | — | `D003-01`, `D003-02`, `D003-03`, `D003-04`, `D003-05`, `D003-06`, `D003-07` | M4/V4 · Bump 및 Bonding |
| `D004` Substrate Solder on Pad | — | `D004-01`, `D004-02`, `D004-03` | M4/V4 · Bump 및 Bonding |
| `D005` Microbump Thermocompression Bonding | — | `D005-01`, `D005-02`, `D005-03`, `D005-04` | M4/V4 · Bump 및 Bonding |
| `D006` Hybrid Bonding | — | `D006-01`, `D006-02`, `D006-03`, `D006-04`, `D006-05`, `D006-06` | M4/V4 · Bump 및 Bonding |
| `E001` TGV Copper Void and Seam | `E001-02` → `#failure/fail-void`<br>`E001-03` → `#failure/fail-void`<br>`E001-04` → `#failure/fail-void` | `E001-01`, `E001-05` | M5–M6/V5 · Reliability 및 Inspection |
| `E002` Glass Microcrack | `E002-02` → `#failure/fail-crack`<br>`E002-04` → `#failure/fail-crack` | `E002-01`, `E002-03` | M5–M6/V5 · Reliability 및 Inspection |
| `E003` Delamination | — | `E003-01`, `E003-02`, `E003-03`, `E003-04` | M5–M6/V5 · Reliability 및 Inspection |
| `E004` Package Warpage | — | `E004-01`, `E004-02`, `E004-03`, `E004-04` | M5–M6/V5 · Reliability 및 Inspection |
| `E005` Bump Failure Mechanisms | — | `E005-01`, `E005-02`, `E005-03`, `E005-04`, `E005-05`, `E005-06`, `E005-07` | M5–M6/V5 · Reliability 및 Inspection |

## M0 Process Sequence의 자체 도면

| Knowledge ID | M0 State | 표현 |
| --- | --- | --- |
| `proc-core` | `M0-X01` | Incoming glass |
| `proc-tgv` | `M0-X02` | Open TGV |
| `proc-seed` | `M0-X03` | Continuous seed |
| `proc-plate` | `M0-X04` | Cu fill and overburden |
| `proc-cmp` | `M0-X05` | Planarization |
| `proc-rdl` | `M0-X06` | Double-sided RDL |

동일 Glass 기준면과 Via 축을 유지한 6개 단면에 V0의 14개 State를 더하면 실제 앱 적용 도면은 20개다. 예를 들어 `C005-02` Conformal plating은 Hollow via 대안 경로이며 Full-fill Sequence에서 제외된다. CMP 전용 `M0-X05`는 양면 Cu·Field Seed 제거 뒤 노출된 단부를 표시한다. V0 원본 전체는 `visual-library/v0/`에서 찾을 수 있다.
