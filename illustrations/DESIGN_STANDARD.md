# V0 Visual Design Standard

단면은 x가 오른쪽, y가 아래 방향이다. 번호표를 형상 외부에 놓고 Leader 끝점을 해당 Layer에 연결한다. English Label과 밝은 도면 바탕을 공통으로 쓰며 Dark mode에서는 주변 UI의 대비를 전환한다. 공정 내 동일 구조는 같은 기준면에서 비교한다.

|Token|Material|HEX|
|---|---|---|
|si|Silicon|#517AA6|
|glass|Glass / glass fiber|#A7D5E1|
|cu|Copper|#C38C48|
|diel|Dielectric / ABF|#8EB19A|
|solder|Solder|#A4ABB4|
|pr|Photoresist|#A897C9|
|core|Organic core / resin matrix|#7D8D61|
|cer|Ceramic|#DED0B4|
|bar|UBM / barrier metal|#737E8A|
|gold|Gold|#D9B84C|
|uf|Underfill|#D2B49C|
|mask|Solder mask|#397B67|
|crack|Crack / defect|#C65353|
|void|Void|#374151|
|laser|Laser beam|#DC5656|

회색 기능층은 Label로 세분한다. IMC는 금속 계면을 알아보기 위해 두껍게 표시했다. 액체와 개질 경로의 보조색은 소재 Token과 별도로 사용한다.

|표시|의미|
|---|---|
|보라색 긴 파선 화살표|Stress 또는 압축 하중|
|황갈색 점선 화살표|Heat flow|
|파란 실선 화살표|Conventional current|
|붉은 파선 화살표|Crack propagation|
|청록색 실선 화살표|수지 또는 화학종 이동|
|가는 회색선과 번호|재료 위치 또는 국부 두께|

모든 Master는 Not to Scale이다. 정량 치수를 추가하는 Revision은 단위, 소재, 적용 조건, 기준면, 문헌 위치를 함께 기록한다. Template의 가상 입력은 Educational Example로 표시한다.

## M0 Integration

V0의 개별 State ID를 그대로 사용한다. M0에서 새로 만든 한 개의 교육용 Glass sequence는 별도 ID 범위 M0-X01–M0-X06을 사용한다. 원본 SVG의 기본 서체인 DejaVu Sans와 sans-serif fallback, 영어 라벨, 외부 번호표, 밝은 단면 배경을 유지한다. 모든 좌표는 SVG drawing unit이다. X02–X06의 Via 중심과 기준면을 고정해 상태 전환 시 재료 경계를 따라갈 수 있게 한다. M0-X05는 별도 제작한 CMP 후 단면이다.

[Parametric Template](process_template.py)는 표준 Python으로 전체 State를 재생성한다. 예를 들어 `python3 illustrations/process_template.py --stage 5`로 해당 CMP 단면 하나를 다시 만들 수 있다. `--output`으로 생성 폴더를 지정한다. 기존 V0 State는 원본을 보존한다.
