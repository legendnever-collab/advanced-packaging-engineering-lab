export const title='가열할 때만 Open이 생기는 이유는 무엇일까?'
export const subject='Materials & Reliability · 열팽창, 구속과 흡습'
export const pair={glass:3.25,cold:56,hot:191,tg:78}
export const sources=[
 ['SCHOTT · BOROFLOAT® 33','Technical Data, p. 1 · Thermal properties. ISO 7991, 20–300 °C 구간 평균 선팽창계수 3.25 ppm/K. 이 값을 좁은 온도 구간에 상수로 적용하는 것은 근사다. 다른 Glass 조성이나 TGV가 있는 적층체의 유효 물성은 별도 측정한다.','https://www.schott.com/-/media/project/onex/products/b/borofloat/downloads/schott-borofloat-technical-data-sheet-english-26032019.pdf'],
 ['Henkel · LOCTITE 3517M','TDS, April 2018, p. 1 · Typical Properties of Cured Material. 120 °C에서 5분 경화한 시편의 TMA Tg 78 °C, DMTA Tg 101 °C, Tg 전후 CTE 56 / 191 ppm/K와 ASTM D790 굽힘 탄성률 3,500 N/mm². 개별 CTE의 피팅 온도 구간과 DMTA 세부 판정점은 이 표에 없다. 제품 추천이나 공정 승인값으로 사용하지 않는다.','https://datasheets.tdx.henkel.com/LOCTITE-3517M-en_GL.pdf'],
 ['TA Instruments · TA423','Frequency Dependence of Glass Transition Temperatures. DMA의 주파수와 전이 판정 기준 설명에 사용했다. 여기서 시험한 수지를 Henkel 제품과 동일시할 수 없다.','https://www.tainstruments.com/applications-notes/frequency-dependence-of-glass-transition-temperatures-ta423/'],
 ['MIT OpenCourseWare · 16.001','Lecture 8, Deformation of bars due to temperature changes. 1차원 열변형과 구속의 관계를 사용했다. 층간 박리 응력 모델은 포함하지 않는다.','https://ocw.mit.edu/courses/16-001-unified-engineering-materials-and-structures-fall-2021/mit16_001_f21_lec08.pdf'],
 ['Tsai, Chang & Pecht · Flip-Chip PBGA','Warpage Analysis of Flip-Chip PBGA Packages Subject to Thermal Loading, 공개 초록. 가열·냉각 중 Shadow Moiré와 변형의 기준 온도, 재료 의존성을 참고했다. PBGA 실험값을 Glass Coupon으로 옮기지 않았다.','https://web.calce.umd.edu/articles/abstracts/2009/Warpage_Analysis.html'],
 ['JSME · 흡습과 계면 박리','1997, 63(614), pp. 2205–2212, 공개 초록. Molding compound의 팽윤과 계면 접착 강도 저하를 함께 다룬 연구다. 이 사례의 Underfill 계면에 대해서는 별도 검증할 가설이다.','https://www.jstage.jst.go.jp/article/kikaia1979/63/614/63_614_2205/_article/-char/en'],
 ['Hitachi High-Tech · FineSAT III','제품 개요의 초음파 반사·투과 검사 원리를 참고했다. 예시 단면에서 검출 가능한 결함 크기나 보증 성능을 정하지 않는다.','https://www.hitachi-hightech.com/in/en/products/semiconductor-manufacturing/cd-sem/inspection-solution/finesat-3.html']
]
export const supports=[
 ['기준 지지','가열 중 외곽이 내려가는 가상의 Glass 형상을 그렸다. Head 위치가 같아도 A3의 Land는 Cap에서 더 멀다. 중앙 B2의 접촉만 확인하면 이 차이를 놓친다.'],
 ['외곽 추가 지지','외곽 지지만 바꿨다고 가정하자. A3의 간격이 줄어들면 접촉 부족 가설을 시험할 수 있다. 지그가 열전달이나 국부 하중도 바꿨는지 확인해야 한다.'],
 ['지지 해제','Head를 올리고 지지를 해제하면 형상이 달라질 수 있다. 이때 측정한 상온 평탄도만으로 가열 중 A3의 간격을 복원할 수 없다.']
]
export const moisture=[
 ['경화 직후','경화 뒤 같은 위치의 SAM 기준 영상을 남긴다. 이미 존재한 Void와 나중에 나타나는 변화를 구별할 출발점이다. 초기 경화 수축과 잔류 응력은 남을 수 있다.'],
 ['흡습 후','수분이 확산되면 수지가 팽윤할 수 있다. 기판이 자유 팽창을 막으면 변형의 일부가 하중으로 전달된다. 동시에 접착 저항도 바뀔 수 있다. 그림의 점은 수분 위치를 상징하며 농도 분포를 계산한 결과가 아니다.'],
 ['재가열 후','가상 단면에서 가장자리 Underfill–Glass 계면 일부가 벌어졌다. 균열을 진전시키는 에너지 방출률 G와 계면이 버티는 임계값 Gc 양쪽을 살펴야 한다. SAM 반사 변화만으로 어느 쪽이 변했는지 알 수 없다.']
]
export const plans=[
 {label:'지지 조건',hypothesis:'외곽 지지를 바꾸면 A3의 열간 간격과 간헐 Open이 함께 감소한다.',
  split:'A는 기준 지그, B는 외곽 지지를 추가한 지그를 쓴다. 접합 전 높이가 비슷한 Coupon을 쌍으로 묶고 각 쌍 안에서 무작위로 배정한다.',
  fixed:'Die·Glass Lot, 표면 Finish, 세정·보관, Head 평행도, 가압 명령, 실측 온도 이력, 접합 후 경화와 전기 검사 조건을 맞춘다.',
  response:'접합 직전 A3와 B2의 상대 Gap, 접합 후 열이력 중 독립 Chain의 단절 횟수와 지속 시간, 같은 위치의 직교 단면을 기록한다.',
  refute:'열간 Gap이 반복해서 줄어도 같은 위치의 Open이 유지되면 단순 접촉 부족 설명은 약해진다. Probe 접촉과 미젖음을 재검한다.',
  confound:'지그 교체로 실측 온도나 접촉 하중이 달라지면 지지 효과와 분리할 수 없다. 온도 센서와 하중 기록을 먼저 대조한다.'},
 {label:'흡습 이력',hypothesis:'같은 재가열 이력에서 수분 노출군의 계면 변화가 건조 대조군보다 크다.',
  split:'같이 경화한 Coupon을 무작위로 나눈다. A는 건조 대조군, B는 습도 노출군으로 두고 두 군의 보관 온도와 시간을 맞춘다.',
  fixed:'재료·두께, 경화도, 표면 전처리, 지지, 노출 후 대기 시간, 재가열 온도 이력, SAM 기준면·Gate·Gain을 맞춘다.',
  response:'경화 직후, 보관 후, 재가열 후 같은 좌표의 SAM 변화 면적을 비교한다. 별도 동반 시편으로 질량 변화를 추적하고 단면과 계면 파단 위치를 확인한다.',
  refute:'흡습 차이가 확인됐는데도 두 군의 계면 변화가 반복 오차 범위에서 겹치면 해당 조건의 수분 가설을 보류한다. 초기 Void와 경화 잔류 응력을 확인한다.',
  confound:'수침 SAM이 수분 이력을 바꿀 수 있다. 두 군의 침지 시간을 맞추고 독립 동반 시편으로 수분 변화를 대조한다.'},
 {label:'열 반복',hypothesis:'한 번의 고온 노출보다 반복 팽창과 수축이 접합부의 누적 손상에 더 크게 기여한다.',
  split:'A는 단일 가열·유지, B는 반복 가열·냉각으로 분리한다. 최고 온도와 고온 누적 유지 시간을 맞추고 모든 전환 구간을 기록한다.',
  fixed:'접합 재료, 경화와 수분 이력, 지지, 배선 길이, 전류, 저항 판독 주기와 이벤트 정의를 통일한다.',
  response:'같은 온도에서 초기 저항 대비 변화, 간헐 Open의 첫 발생 시점과 지속 시간, 종료 후 접합부 균열 위치를 함께 기록한다.',
  refute:'단일 유지군에서 같은 열화가 재현되면 반복 변형만으로 설명하기 어렵다. 고온 체류 중 계면 변화와 계측 Drift를 조사한다.',
  confound:'반복군은 전환 시간과 전체 시간이 다르다. 차이가 크면 시간 대조군을 추가한 뒤 피로와 열 노화를 분리한다.'}
]
export const protocol='독립 Coupon을 실험 단위로 삼고 Lot와 패널 위치를 블록화한다. 예비 반복에서 측정 산포와 검출할 차이를 추정해 표본 수, 중단 조건, 결측 처리, 판정 기준을 본시험 전에 정한다. 한 Coupon의 여러 Pad를 독립 반복으로 세지 않는다.'
export const terms=[
 ['CTE','온도 변화에 따른 자유 길이의 상대 변화율. 선팽창계수는 방향과 온도 구간을 붙여 읽는다.'],
 ['Tg','비정질 영역의 분자 운동이 측정 시간 척도에서 달라지는 전이 영역의 대표 온도다.'],
 ['Modulus','변형에 대한 응력의 민감도. 인장, 굽힘, 동적 저장 탄성률은 각각 시험법과 조건을 붙인다.'],
 ['Warpage / Gap','Warpage는 한 표면의 기준면 대비 형상이다. Gap은 같은 위치에서 마주 보는 두 표면 사이의 거리다.'],
 ['SAM / Gate','Scanning Acoustic Microscopy. 반사 신호의 특정 도달 시간 구간을 골라 관심 깊이의 응답을 영상화한다.'],
 ['G / Gc','균열 면적 증가당 방출되는 에너지와 계면 파괴 저항을 뜻한다. 온도, 수분과 균열 모드가 달라지면 다시 평가한다.']
]
export const outcomes=[
 ['Gap과 Open이 함께 감소','기준 지그에서 A3의 상대 Gap은 +2.2 µm, 추가 지지 후 +0.4 µm였다. 같은 관찰 시간에 단절 기록도 6회에서 1회로 줄었다.','접촉 부족과 일치하는 방향이다. 하중과 실제 온도 이력이 같은지 확인한 뒤 독립 Coupon에서 반복한다. 한 시편의 이벤트 횟수만으로 개선율을 확정할 수 없다.'],
 ['Gap만 감소','같은 조건에서 A3의 상대 Gap은 +2.2 µm에서 +0.4 µm로 줄었지만 단절은 두 군 모두 6회였다.','측정한 간격 변화만으로 Open을 설명하기 어렵다. 기준 지지로 돌아가 Probe를 바꾸고, 같은 위치의 직교 단면과 파단면에서 미젖음 여부를 확인한다.'],
 ['온도 이력도 변화','Gap과 Open 모두 줄었지만 추가 지지군의 계면 온도가 더 낮았다. 두 군의 Head 설정 온도는 같았다.','지그가 열 경로도 바꿨다. 지지 효과는 미판정으로 두고 계면 온도 이력을 맞춘 후 비교한다. Head 설정값만 맞추면 같은 오류를 반복한다.']
]
