# M1 Section Library

[Manifest](manifest.json) · Revision 1.0.0 · 좌표는 교육용이며 실제 치수가 아니다. [Parametric SVG generator](generate.py)는 외부 Python 패키지 없이 SVG를 재생성한다. PNG는 각 SVG를 Inkscape로 폭 1200 px에 내보냈다. 앱은 SVG를 사용한다.

| V0 Master · v0.1.0 | 사용 State | Route와 기준면 |
|---|---|---|
| A001 | 01 | 적층 PCB의 양 외층과 Core. 접속층 선택은 별도 M1-pth 확대도에서 수행한다. |
| A002 | 01–03 | Stacked/Staggered HDI의 직전 Pad. 각 State는 적층과 개구·충전을 묶는다. |
| A003 | 01 | Die bump부터 Package, Board-side ball까지의 Assembly 경계 |
| B002 | 01–03 | Inner Cu 단차 위 Film 적층·유동·경화. RCC의 표면 Foil 예시와 구분한다. |
| B003 | 01–03 | 절연층 아래 Target Cu에 대한 Laser 조사·제거·노출 |
| B004 | 01–03 | Via floor 표면에서 잔사 제거와 후속 금속화 준비 |

원본 위치와 Revision은 [V0 Asset Manifest](../../visual-library/v0/ASSET_MANIFEST.json)에 있다. 각 State는 화면의 V0 선택기로 확인한다. R0 기준과 원격 v1/* 조회에서 채택할 V1 도면은 확인되지 않았다.

## Preview gallery

| Assembly | PCB PTH | Substrate blind |
|---|---|---|
| ![](M1-assembly.svg) | ![](M1-pth.svg) | ![](M1-blind.svg) |

| State | PCB · RCC | FC-BGA · ABF |
|---|---|---|
| Core stock | ![](M1-pcb-0.svg) | ![](M1-fcbga-0.svg) |
| Patterned core | ![](M1-pcb-1.svg) | ![](M1-fcbga-1.svg) |
| Lamination | ![](M1-pcb-2.svg) | ![](M1-fcbga-2.svg) |
| Opening | ![](M1-pcb-3.svg) | ![](M1-fcbga-3.svg) |
| Desmear | ![](M1-pcb-4.svg) | ![](M1-fcbga-4.svg) |
| Plated pattern | ![](M1-pcb-5.svg) | ![](M1-fcbga-5.svg) |
| Build-up | ![](M1-pcb-6.svg) | ![](M1-fcbga-6.svg) |

두 Route에서 Core 윗면은 동일한 y=120에 있다. PCB PTH는 최종 Board를 관통하며 중간 Plane에는 Clearance가 있다. FC-BGA 확대도는 상부 두 Cu층만 접속한다. 측면의 S/L은 각 기판 내부의 독립 Layer 번호다. Assembly BGA ball과 상세 단면 Via는 동일 Net으로 특정하지 않았다.

**Technical validation.** 구조 원리와 범위는 M0 교재 조사 기록, [Ajinomoto ABF process 그림](https://www.ajinomoto.com/assets/innovation/pdf/ABF-presentation.pdf), 앱 Reference를 참조했다. Laser 개구 뒤 잔사는 가능한 교육 사례다. Blanket seed와 Resist의 개별 시점은 Metallization 순변화에 포함된다. 작성자 검토 및 자동 Rendering 확인, 독립 전문가 검토 대기.
