export const title='로직을 위로 쌓으면 무엇을 다시 검증해야 할까?'
export const subject='Chiplet · HBM · CPO 통합 설계 검토'
export const notes=[
 ['계산 결과가 메모리로 가는 길','A에서는 Compute와 I/O 사이 신호가 양쪽 접합부와 Interposer 배선을 지난다. B에서는 상부 Compute가 하부 I/O의 활성면에 직접 연결된다. 그다음 HBM으로 가는 구간은 여전히 옆으로 달린다. 수직화로 줄어드는 구간을 먼저 지목해야 한다.','HBM 내부의 TSV 적층은 양쪽에 공통이다. 여기서 2.5D와 3D를 가르는 기준은 Compute와 I/O의 상대 배치다. 단면의 두 전기 경로는 서로 다른 논리 구간을 이어 그린 것이다. I/O 내부의 재구동과 별도 Return path는 생략했다.','같은 전송률·패턴과 수신기 설정에서 D2D BERT와 Eye scan으로 마스크 대비 최저 시간 여유를 비교한다. HBM 대역폭과 Optical Engine 전기 입력은 별도 검증한다.'],
 ['위쪽 Die가 열을 가리는 경우','단면의 TIM에서 아래로 내려가 보자. A의 I/O는 자체 후면으로 열을 뺄 수 있다. B에서 I/O의 위쪽 열경로는 Bond와 Compute를 더 지나고, 두 발열원이 같은 투영 면적을 쓴다. 아래쪽 열 분산과 접촉 열저항에 따라 실제 온도 순위는 바뀔 수 있다.','총전력이 같아도 Hotspot의 겹침과 전력 지도가 다르면 최고 온도가 달라진다. 뚜껑 표면 IR 영상 하나로 매립된 I/O의 Junction 온도를 대체하면 이 차이가 사라진다.','전력 지도와 냉각 경계를 맞추고 보정한 온칩 센서와 뚜껑 온도를 동시에 기록한다. TIM 접촉과 두께를 대조하고 부하를 교대로 켜 열 간섭을 분리한다.'],
 ['Warpage 지도에서 읽어야 할 두 좌표','전체 휨의 최고점과 최저점은 다른 위치에 있을 수 있다. 여기서는 I/O 외곽 접점의 상·하 기준점 사이 법선 거리 변화의 절댓값을 본다. 이 값은 접합부 변형의 관찰 지표다. Open을 직접 입증하지는 않는다.','Shadow moiré는 노출면의 높이장을 보여 준다. 매립 접점에는 같은 위치를 노출한 관찰용 Coupon과 기준 마크가 필요하다. 절단이 구속을 바꿀 수 있으므로 원래 조립체와 변형 경향을 대조한다.','8장처럼 외곽과 중앙 대조점을 등록한다. 온도별 표면 형상, 측면 변위와 Daisy-chain 저항을 동기화한다. 9장의 Lot 블록 안에서 지지 방식과 표면 이력을 교차해 미젖음 가설을 분리한다.'],
 ['같이 움직인 거리는 손실로 남지 않는다','광축을 따라 빛이 오른쪽으로 나간다고 하자. PIC와 Fiber Array Unit이 동시에 위로 이동하면 모드 중심 간격은 유지된다. 광축에 수직인 방향에서 두 기준점이 얼마나 다르게 이동했는지가 중요하다.','두 모드의 전기장 진폭을 exp(−r²/w²)로 놓는다. 동일한 원형 Gaussian을 평행 이동하면 정규화한 중첩의 제곱은 exp(−d²/w²)이다. 따라서 추가 손실은 (10/ln 10)(d/w)² dB다. w는 1/e² 강도 반경이며 MFD의 절반이다.','같은 파장·편광에서 Power meter로 결합 지도를 얻고, 온도별 PIC와 FAU 마크를 공통 기준으로 추적한다. 재정렬 뒤 남는 손실은 각도, 초점, 반사와 광원 변동을 따로 조사한다.']
]
export const refs=[
 ['TSMC · CoWoS','Interposer 위 로직과 HBM 병렬 배치의 공개 예. 이 강의의 Glass 구조와 제품 사양은 무관하다.','https://www.tsmc.com/english/dedicatedFoundry/technology/cowos'],
 ['Samsung Semiconductor · HBM','DRAM 적층 및 TSV 연결의 역할. 그림의 층수는 축약했다.','https://semiconductor.samsung.com/kr/dram/hbm/'],
 ['imec · 3D integration','기능 분할과 수직 적층의 설계 선택. B의 배치는 가상이다.','https://www.imec-int.com/en/expertise/cmos-advanced/connect/3d-integration'],
 ['imec · Thermal challenges','국부 발열과 열 경로를 검토하는 배경. 가상 온도값을 문헌에서 가져오지 않았다.','https://www.imec-int.com/en/articles/navigating-thermal-challenges-advanced-systems-chip'],
 ['JEITA ED-7306 · 2007 공개본','고온 Package Warpage 측정 영역과 기준면 참고. 강의의 국부 변위 한계는 자체 예시다.','https://www.akrometrix.com/wp-content/uploads/2015/11/JEITA_ED7306_Warpage_Specification_2007.pdf'],
 ['imec · Interfacing silicon photonics','CPO 광 인터페이스의 모드 크기와 정렬 공차. 특수 Coupler의 성능은 전용하지 않았다.','https://www.imec-int.com/en/articles/interfacing-silicon-photonics-high-density-co-packaged-optics'],
 ['RP Photonics · Fiber Joints','평행 오프셋 Gaussian 중첩식에서 두 반경이 같은 경우만 적용했다.','https://www.rp-photonics.com/tutorial_passive_fiber_optics6.html']
]
export const sequence=[
 ['공통 구조부터 고정한다','같은 Compute와 I/O 기능, HBM 용량, 광 채널 수, 부하를 가정한다. Glass Interposer 상부 Cu RDL은 서로 다른 Pad 배열을 연결한다. HBM의 TSV는 내부 수직 연결을 맡는다. 광원과 전원망은 비교에서 고정하고 도면에서는 생략했다.'],
 ['조립 순서가 갈라지는 지점을 찾는다','A는 선별한 Compute와 I/O를 각각 접합한다. B는 표면 평탄도와 입자를 확인한 뒤 활성면끼리 Cu·절연막 Hybrid bonding을 하고, I/O의 후면 TSV 접속을 통해 Stack을 실장한다. 접합 전후 Chain 검사로 불량 유입 단계를 구분한다.'],
 ['냉각과 광정렬을 함께 확인한다','두 후보 모두 HBM과 Optical Engine을 연결하고, TIM과 냉각판의 하중을 재현한 상태에서 광축을 맞춘다. 가상 공정에서는 광출력을 보며 FAU를 고정한 뒤 경화와 온도 변화에 따른 이동을 재측정한다. 실제 조립 순서는 접착제 열 이력과 장비 접근성에 맞춰 정한다.']
]
export const glossary=[['Chiplet','기능을 분할해 다른 Die와 패키지 안에서 연결하는 Die'],['D2D','Die-to-Die 신호 연결. 이 예에서는 Compute와 I/O 사이'],['HBM','High Bandwidth Memory. TSV로 연결한 적층 메모리'],['CPO','Co-Packaged Optics. 연산 또는 통신 칩과 광엔진을 패키지 수준에서 통합하는 방식'],['TIM','Thermal Interface Material. 두 고체 사이의 미세 공극을 채우는 열전달 재료'],['FAU','Fiber Array Unit. 광섬유들의 상대 위치를 유지하는 조립체']]
