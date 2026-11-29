# Technical References

V0에서 가져온 State는 원본 v0.1.0의 Asset ID와 SVG Byte를 보존한다. [V0 Reference Register](V0_REFERENCE_REGISTER.json)에 사용한 출처만 수록했다. 각 State의 Source location은 [Manifest](manifest.json)에 있다. Gallery의 PNG는 개별 State SVG를 폭 2400 px로 렌더링한 것이다. 원본 패키지의 Master PNG는 여러 State를 합쳐 보여줄 수 있다.

| 자체 제작 Asset | 문헌과 연결한 부분 | 교육용 가정 |
| --- | --- | --- |
| M0-X01 | 유리 재료 및 수직 접속의 공정 개요. ref-fund, ref-tgv | 가공 전 평탄한 유리 한 장 |
| M0-X02 | Laser modification 이후 선택 식각이 개구를 형성한다. ref-sle, ref-tgv | 한 방향 Taper를 갖는 단일 관통공. Taper와 실제 Etchant의 정량 대응은 다루지 않는다. |
| M0-X03 | 절연체 유리의 연속 전도 경로 및 Sidewall coverage. ref-tgv, ref-fill | 양면까지 연속인 Cu Seed를 그렸다. Adhesion film은 기능을 보여주기 위해 과장했다. |
| M0-X04 | 전해도금에서 Via 내부와 외부 양면에 Cu가 성장할 수 있다. ref-fill, ref-plating, ref-cmp | 완전 충전 목표를 달성한 One-route example. 도금 완료 상태의 관측 단면이며 실제 성장 속도는 다루지 않는다. |
| M0-X05 | TGV의 외부 양면에 쌓인 Cu overburden을 제거한다. ref-cmp | 양면의 Field metal 제거 후 초기 Glass 기준면이 회복되고 Cu 단부가 노출된 이상화 상태. CMP dishing·erosion·recess·glass loss 및 양면 처리 순서를 생략했다. |
| M0-X06 | 노출된 TGV 단부에서 양면 RDL로 Electrical path를 이어간다. ref-tgv 및 V0 C006의 공정 설명 | Dielectric 접촉 개구와 Cu routing 한 층씩을 표시했다. 모든 Net 및 실제 Layout은 그림 범위를 벗어난다. |

ref- 접두어 식별자의 서지·위치·한계는 [Application Reference Register](../content/references.json)에서 확인할 수 있다. 원 경로별 출처는 [Reference Inventory](../docs/REFERENCE_INVENTORY.md)에 있다. 공정 창·Failure Probability나 실제 기업의 적층·치수는 이 그림에서 산출할 수 없다.
