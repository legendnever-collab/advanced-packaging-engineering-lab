export const title='검사에서 보이지 않은 결함을 어떻게 찾을까?'
export const subject='Failure Analysis · Optical, X-ray, SAM과 SEM'
export const methods=['Optical','X-ray','SAM','단면 · SEM']
export const legends=[
 'FA01　가시광 반사 관찰 · 왼쪽은 위치 등록용 설계도다. 오른쪽은 광로 개념도이며 비축척이다.',
 'FA02　어두운 띠는 하부 Cu의 투영이다. 붉은 점선은 가정한 틈의 위치다. X-ray로 실제 검출한 신호는 표시하지 않았다.',
 'FA03　황색은 시간창, 붉은 점선은 목표 Echo의 중심이다. 오른쪽은 같은 시간창으로 만든 가상 평면도다.',
 'FA04　왼쪽의 검은 선은 절단 위치, 붉은 타원은 가정한 틈이다. 오른쪽은 노출면의 재료 구분도다. 수직 틈을 과장했다.'
]
export const sources=[
 ['Nikon MicroscopyU · 광학 분해능','Matching Camera to Microscope Resolution, Formula 1. Rayleigh 두 점 분해 기준과 Sampling을 참고했다. 매립 구조의 검사 성능이나 반사광에서의 최소 선폭을 보증하지 않는다.','https://www.microscopyu.com/tutorials/matching-camera-to-microscope-resolution'],
 ['NIST · X-ray 감쇠','X-Ray Mass Attenuation Coefficients §2. 단색 좁은 빔의 지수 감쇠식이다. 다색 광원과 산란이 있는 실제 장비의 회색조로 직접 변환하지 않는다.','https://physics.nist.gov/PhysRefData/XrayMassCoef/chap2.html'],
 ['Nikon · 2D DR과 X-ray CT','X-ray CT 검사 서비스, FAQ의 방사선 투영 및 단층 촬영 비교를 참고했다. 장비 사양은 교육용 형상에 적용하지 않았다.','https://industry.nikon.com/ko-kr/services/x-ray-ct-inspection/'],
 ['Zadeh 외 · Sensors 25, 7499 (2025)','SAM Review, Fig. 8과 주변 설명. A/B/C-scan, 시간창 선택과 주파수별 침투·해상도 관계를 참고했다. 본 예시의 신호 세기는 임의값이다.','https://www.mdpi.com/1424-8220/25/24/7499'],
 ['Struers · Microelectronics','Target preparation과 manual preparation. 제어 연마, 위치 보존, Smear와 Relief를 참고했다. 연마 제거량과 검출 한계는 시편별로 측정한다.','https://www.struers.com/en/Knowledge/Materials/Microelectronics'],
 ['JEOL · SEM Application Data Sheet','§3, Information acquired with backscattered electrons. 조성과 형상에 따른 BSE 대비를 설명한다. 회색조만으로 원소나 결함 원인을 특정할 수 없다.','https://www.jeol.com/applications/pdf/sm/802_en.pdf'],
 ['Thermo Fisher Scientific · Advanced packaging FA','Site-specific cross-section과 연속 FIB 가공 및 SEM 영상화를 참고했다. 가상 절단 결과와 실제 장비 성능을 구분한다.','https://www.thermofisher.com/blog/semiconductors/supporting-advanced-packaging-with-integrated-semiconductor-failure-analysis-workflows/']
]
export const steps=[
 ['전기적 재현과 좌표 보존','A3와 B2의 독립 Chain을 같은 온도와 판독 조건에서 비교한다. Probe를 바꾸고 저항이 튄 시점의 온도·하중을 남긴다. 여러 접점이 직렬이면 위치부터 좁힌다.'],
 ['표면 기록과 X-ray','세정 전에 외관, 방향 마크, 좌표 변환과 배율을 기록한다. 정면과 경사 투영을 같은 기준에 정합한다. 겹침이 남으면 CT 단면을 검토한다.'],
 ['수침 전 분기와 SAM','수분이나 오염이 원인 후보라면 원상태의 별도 시편을 확보한다. 수침에 적합한 시편에서 기준점과 의심점의 A-scan을 저장하고 같은 계면을 따라 Gate를 설정한다.'],
 ['절단 승인과 단면 확인','비파괴 결과로 목표 좌표와 허용 오차를 정한다. 원본 하나를 처음부터 직교 방향으로 두 번 자를 수 없으므로 대조 시편과 잔여 블록을 배정한다. 목표 전부터 단계 연마하고 필요 시 FIB–SEM 연속 단면을 검토한다.'],
 ['가설 검증','단면의 틈이 전기 이상과 같은 위치에서 반복되는지 확인한다. 지지 조건을 바꿨을 때 Gap만 줄고 Open이 남으면 접촉 부족 가설을 낮추고 미젖음과 균열을 분리한다.']
]
export const terms=[
 ['Fiducial','서로 다른 장비의 좌표를 같은 기준에 맞추기 위한 표식이다.'],
 ['NA / Sampling','NA는 광학계의 수광 각도와 매질 굴절률에 의해 정해진다. Sampling은 물체면에서 인접 화소가 떨어진 간격이다.'],
 ['DR / CT','Digital Radiography는 한 방향의 투영을 얻는다. Computed Tomography는 여러 방향의 투영으로 체적을 재구성한다.'],
 ['A-scan / C-scan','한 점의 시간별 반사 신호와 특정 시간창에서 추출한 신호를 평면 전체에 배치한 영상이다.'],
 ['SE / BSE','Secondary Electron은 표면 형상에 민감하다. Backscattered Electron은 평균 원자번호와 면 기울기 등의 영향을 받는다.'],
 ['Smear / Relief','연한 금속이 인접 영역으로 끌려간 흔적과 재료별 제거율 차이로 생긴 단차다. 둘 다 실제 계면을 오판하게 만들 수 있다.']
]
export const lessons=[
 ['광학 해상도를 높이면 어디까지 보일까?',
 '좌표계와 표면 상태는 이후 모든 검사의 기준이다. A1의 방향 표식과 반대편 마크를 함께 기록하고 다른 마크로 변환 오차를 확인한다. 뒤집은 시편에서는 좌우가 바뀔 수 있다.',
 '반사광 현미경에서 대물렌즈가 모으는 것은 관찰면에서 돌아온 빛이다. 가시광 경로가 금속으로 막힌 이 구조에서는 NA를 올려도 Solder 아래의 틈을 직접 볼 수 없다. 노출된 단면이나 표면 결함의 검토에는 유용하다. [1]',
 'NA 0.2에서 시작하기','NA를 0.9로 올려 보자. 두 점 분해 간격이 작아져도 매립부에 대한 판정은 그대로다.'],
 ['정면 투영 한 장에 몇 개의 층이 겹쳤을까?',
 '단색 좁은 빔에서는 −ln(I/I₀) = ∫ μ ds다. 같은 경로에서 금속 일부를 공극이 대신하면 감쇠가 작아진다. 하지만 틈이 얇고 다른 층의 Cu가 겹치면 투영 한 장으로 어느 깊이에 변화가 생겼는지 분리하기 어렵다. [2]',
 '광원과 검출기 사이에서 시편 각도를 바꾸면 깊이가 다른 물체의 상대 투영 위치가 움직인다. 공통 Land 평면으로 다시 정합해 비교한다. 배율을 올리기 전에 초점 크기, 물체면 화소 크기, 흔들림과 대비를 확인한다. CT도 작은 Voxel만으로 얇은 틈의 검출을 보장할 수 없다. [3]',
 '하부 Cu를 반대 방향으로 이동','정면에서 A3의 관심 영역과 겹치던 하부 Cu가 음의 각도에서 분리된다. 틈의 대비가 충분한지는 별도로 검증해야 한다.'],
 ['반사파가 사라졌을까, 시간창에서 벗어났을까?',
 '집속된 초음파 펄스를 보내고 같은 위치에서 반사파를 받는다. 수직 입사하는 평면파의 압력 반사계수는 (Z₂ − Z₁)/(Z₂ + Z₁)이다. 음향 임피던스 Z = ρc가 크게 달라지는 경계는 강하게 반사할 수 있다. 실제 다층체에서는 선행 계면의 반사와 감쇠가 뒤의 경계를 가릴 수 있다. [4]',
 '주파수를 높이면 같은 매질에서 파장이 짧아진다. 동시에 감쇠가 커져 깊은 계면의 신호가 약해질 수 있다. 얕은 기준 반사와 목표 Echo의 상대 시간을 먼저 확인한 뒤 초점, 대역폭, Gate를 맞춘다. 시간창만 좁혀도 서로 겹친 두 펄스를 분리할 수 있는 것은 아니다. [4]',
 'Echo만 10눈금 지연','A-scan에는 피크가 남아 있다. 표면 Echo 기준으로 Gate를 다시 맞추면 같은 계면의 반사 영역이 돌아온다.'],
 ['정중앙 단면이 깨끗하면 접합부도 깨끗할까?',
 '목표를 남겨 두고 단계적으로 연마한다. 연한 Solder가 끌리면 실제 틈을 덮을 수 있고, 수지와 금속의 제거 속도가 다르면 단차가 틈처럼 보일 수 있다. 연마 전후와 대조점을 비교하고 필요하면 국부 이온 가공으로 표면을 다시 확인한다. [5, 7]',
 '노출된 면에 전자빔을 주사해 SE와 BSE 영상을 같은 위치에서 비교한다. BSE가 어두운 띠 하나만으로 Void를 선언하기 어렵다. 수지, 표면 경사와 충전 효과를 살피고 추가 단면에서 형상이 이어지는지 확인한다. EDS 조성 정보만으로 과거 접합 순간의 미젖음과 이후 균열을 구별할 수 없다. [6]',
 '중앙을 비껴간 틈 확인','X–Z 중앙면에서 시작해 목표 중심으로 이동한다. 방향을 Y–Z로 바꾸고 다시 목표 중심을 지나면 관찰 폭이 10 µm에서 4 µm로 바뀐다.']
]
