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
