# M2 Asset 및 Reference 변경 기록

[M2 Manifest](../illustrations/m2/manifest.json)는 전체 SVG 14개를 경로와 Revision으로 연결한다. [Parametric generator](../illustrations/m2/generate.py)와 1280 px PNG도 함께 제공한다. V0 0.1.0의 B005에서 Seed·노광 현상·도금·박리·Seed 제거 순서, B006에서 SAP와 Foil 기반 mSAP의 차이를 대조했다. C006은 양면 Glass TGV RDL 예이므로 FC-BGA 횡단면으로 채택하지 않았다. 이번 기준선과 원격 v1/*에서 검증된 V1 소스는 확인되지 않았다.

| 채택 ID | 용도와 적용 조건 |
|---|---|
| M1-assembly 1.0.0 | 기존 조립 단면 재사용. PCB와 상부 기판 배선의 탐색 영역을 겹쳐 표시한다. |
| M2-N1, M2-N2 1.0 | Bump pad P에서 Fan-out via pad Q까지의 대표 종단면. 점선은 단면 밖 경로다. |
| M2-SAP-0…4, M2-mSAP-0…4 1.0 | 동일 횡단면 두 배선. Dielectric 상면은 y=115, Seed와 Foil 두께는 비교용 도식 단위다. |
| M2-neck, M2-short 1.0 | 최종 국부 단면. 전기적 Open 위치 또는 잔류물 조성을 시각만으로 단정할 수 없다. |

## Gallery

| 공정 | SAP | mSAP |
|---|---|---|
| Conductive base | ![](../illustrations/m2/M2-SAP-0.svg) | ![](../illustrations/m2/M2-mSAP-0.svg) |
| Develop | ![](../illustrations/m2/M2-SAP-1.svg) | ![](../illustrations/m2/M2-mSAP-1.svg) |
| Plate | ![](../illustrations/m2/M2-SAP-2.svg) | ![](../illustrations/m2/M2-mSAP-2.svg) |
| Strip | ![](../illustrations/m2/M2-SAP-3.svg) | ![](../illustrations/m2/M2-mSAP-3.svg) |
| Etch | ![](../illustrations/m2/M2-SAP-4.svg) | ![](../illustrations/m2/M2-mSAP-4.svg) |

## 근거 범위

[교재 조사 기록](REFERENCE_INVENTORY.md)의 2025 교재 인쇄 pp. 19–27 및 2009 교재 Ch. 7의 Organic build-up 범위를 적용했다. [IMAPS의 Panel-level RDL 연구](https://imapsource.org/article/116712-embedded-trace-and-rdl-copper-plating-process-for-panel-level-packaging-applications.pdf)는 SAP/mSAP Pattern plating과 Flash etch 비교의 근거다. [Mitsui의 MicroThin 발표](https://www.mitsui-kinzoku.com/Portals/0/resource/uploads/topics_091027e.pdf)는 Pattern plating 이외 부분의 Foil 제거를, [mSAP 발표](https://www.mitsui-kinzoku.com/Portals/0/resource/uploads/topics_161128e.pdf)는 초박 Foil 기저 도체의 역할을 뒷받침한다. 장비 조건에 따라 Via wall의 추가 금속화가 필요할 수 있다. Net 배치, Coupon 관찰 및 반증 문장은 교육 설계이며 실측 결과가 아니다.
