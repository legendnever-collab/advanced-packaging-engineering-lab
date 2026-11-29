# M0 Illustration Validation

이 통합본은 V0 v0.1.0의 14개 개별 State와 M0에서 새로 작성한 동일 기준면 단면 6개를 담았다. V0 원본 전체는 30개 Master와 104개 State다. 독립 Packaging 전문가의 승인은 대기 중이다.

| 검사 대상 | 확인 결과 |
| --- | --- |
| Asset identity | ID 20개가 고유하다. 원본에서 추출한 14개 SVG는 해당 V0 State와 Byte가 동일하다. |
| SVG와 PNG | 20개 SVG를 XML 파싱하고 파일 내 ID 중복을 검사했다. Inkscape로 개별 State를 렌더링하고 PNG 20개의 디코딩 및 가로 2400 px를 확인했다. Contact sheet에서 구조, Leader, 내장 영문 라벨을 확인했다. |
| 출처 | 각 Manifest 항목의 referenceIds가 V0 Register 또는 Application Reference Register의 실제 ID로 해석된다. 원본 가정·출처 위치·버전과 자체 제작분의 근거를 함께 기록했다. |
| 재생성 | 표준 Python Template으로 6개 단면을 별도 폴더에 다시 생성해 각 SVG의 Byte 일치를 확인했다. |
| 구조 일관성 | 모든 단면에 같은 Glass 표면 위치를 사용했다. 개구 뒤 Via 중심과 Taper가 고정되고 Seed가 양면에서 연속되며 내부 Cu fill 및 양면 Overburden이 추가된다. X05에서 Field metal 제거 후 Cu 단부가 노출된다. X06의 RDL 접점은 Cu 단부 안에 착지한다. |
| 교육 범위 | 좌표는 그림 단위다. 두께, 공정 공차, 수율, 응력, 전기저항을 예측하지 않는다. V0의 C005-02 Conformal plating은 별도 Hollow via 경로이므로 이 Full fill Sequence 사이에 끼워 넣지 않았다. |
| Gallery | 정적 Gallery의 SVG 20개와 PNG 20개 링크, 그룹 내비게이션, 문서 링크를 파일시스템 기준으로 확인했다. 독립 Gallery 파일의 PC 및 Mobile Browser 상호작용은 별도 실기기 검증 항목이다. Application에서의 표시 검사는 M0 통합 검증 보고서에 기록한다. |
