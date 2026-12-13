import type {Machine} from '../../src/models/equipment'
type Product = [model:string,feature:string,url:string]
type Lesson = {
  name:string,title:string,intro:string,flow:string,principle:string,formula:string,conditions:string,
  glossary:[term:string,definition:string],diagnosis:[observation:string,alternative:string,test:string],request:string,
  products:[Product,Product],sources:Product[],chapter:number,asset:string
}
export const equipment:Record<Machine,Lesson>={
 sputter:{
  name:'Sputter',title:'표면에는 Cu가 있는데 왜 TGV의 허리에서 도금이 끊길까요?',
  intro:'Glass의 평탄부와 Via 벽을 하나의 Coupon에 둡시다. 같은 시간 동안 증착해도 두 면에서 Target이 보이는 방향이 다릅니다. 각도를 바꾸면서 오른쪽 벽이 얼마만큼의 깊이까지 입자를 받는지 보세요.',
  flow:'탈가스와 표면 전처리를 거친 Glass를 진공 Chamber에 올립니다. Ar 플라즈마의 양이온이 음극 Target을 때리면 방출된 금속 원자가 시편에 도달합니다. Adhesion layer와 Cu seed를 차례로 형성한 뒤 홀의 입구·허리·출구에서 연속성을 확인합니다.',
  principle:'표면 법선에서 기울어진 평행 입자 다발이 수직 벽에 닿는다고 가정합니다. 깊이 z까지 내려갈 때 가로 이동은 z tan θ입니다. 그 이동이 개구 폭을 넘으면 맞은편 입구가 가립니다. 각도를 키우면 보이는 벽에는 입자가 더 수직에 가깝게 닿지만, 도달하는 깊이는 줄어듭니다.',
  formula:'z = min(H, W / tan θ)　·　J벽 / J평면 = tan θ',
  conditions:'가상 직벽 개구 W = 40 µm, H = 100 µm. 한쪽에서 한 번 증착하는 2D 단면입니다. 유입량 비는 가려지지 않은 벽의 국부값입니다. 막의 부착률, 산란, 재스퍼터링, 기판 회전과 실제 막 두께 분포는 별도 측정합니다.',
  glossary:['한 점에서의 Step coverage', '해당 위치의 막 두께를 평면 기준막 두께로 나눈 값입니다. 입사 유량비로 두께비를 해석하려면 두 면의 부착률과 증착 시간을 확인해야 합니다.'],
  diagnosis:['평면 Sheet resistance는 일정하지만 Via Chain 저항은 높습니다.','허리의 Seed 단절과 후속 도금의 불완전한 Wetting 모두 같은 전기 결과를 낼 수 있습니다.','도금 전 시편을 보존해 입구·허리·출구의 단면을 먼저 비교합니다. 같은 Seed의 다른 시편에서 Wetting 조건만 바꿔 원인을 좁힙니다.'],
  request:'같은 Hole profile을 가진 Coupon에 대해 단면 위치, 양면 처리 순서, 회전 조건과 대기 노출 시간을 함께 요청합니다.',
  products:[['Evatec CLUSTERLINE 600','Panel용 플랫폼에 Degas·Etch·PVD 모듈을 조합한다.','https://evatecnet.com/products/clusterline-family/cln-600/'],['ULVAC SMV','PLP용 Ti/Cu seed 증착을 명시한다.','https://www.ulvac.co.jp/en/products/sputtering_system/smv/']],
  sources:[['TGV 공정 통합 Review','Hole 형상, Seed 피복과 충전의 관계를 참고했다. 각도 계산은 자체 기하 예제다.','https://www.mdpi.com/2072-666X/17/6/720']],chapter:5,asset:'EQ01'
 },
 plating:{
  name:'Cu Plating',title:'정류기의 전류가 일정한데 왜 외곽 Pillar가 높을까요?',
  intro:'정류기에 표시된 전류를 시간에 대해 적분하면 시편 전체에 공급한 전하가 나옵니다. 그중 어느 개구에 얼마가 흘렀는지는 이 숫자 하나로 알기 어렵습니다. 전체 전하를 고정하고 중앙과 외곽에 배분되는 몫을 바꿔 봅시다.',
  flow:'전처리와 Wetting 후 Seed를 Cathode 접점에 연결합니다. 용액의 Cu²⁺가 개구에서 전자를 받아 Cu가 됩니다. 전해액 순환은 이온을 공급하고 전극 배치, Shield, Seed 면저항과 개구 밀도는 국부 전류 분포에 영향을 줍니다. 도금 직후 높이 지도를 저장합니다.',
  principle:'전자 두 몰이 Cu 한 몰을 석출합니다. 국부 전하로 질량을 구하고 밀도와 실제 열린 면적으로 나누면 두께가 됩니다. 같은 개구 면적에서는 외곽에 전하가 더 흐른 만큼 중앙의 전하가 줄어듭니다. 전류 효율이 일정하면 두 영역 평균은 유지됩니다.',
  formula:'h = η Q M / (n F ρ A)',
  conditions:'가상 Cu²⁺ bath, 총 12 C, 두 구역의 노출 면적 각 1 cm², 효율 1. Cu 몰질량 63.55 g/mol, 밀도 8.96 g/cm³, n = 2, F ≈ 96485 C/mol. 슬라이더는 관측 또는 가정한 전하 배분입니다. Shield 위치를 전하 비율로 바꾸려면 실측 지도가 필요합니다.',
  glossary:['Current efficiency', '특정 위치에 흐른 전하 중 목표 금속의 석출에 사용된 비율입니다. 개구 면적을 같게 유지해야 전하 배분 효과를 분리할 수 있습니다.'],
  diagnosis:['외곽 높이가 커지고 중앙 높이는 낮아졌습니다.','전류 집중 외에 위치별 Resist 개구 면적과 국부 물질전달 차이도 높이 지도를 바꿉니다.','같은 Seed 저항과 동일 Mask를 쓰고 개구 면적을 실측합니다. 접점 방향을 바꾼 시편과 유량만 바꾼 시편의 두께 지도를 비교합니다.'],
  request:'전하량과 실측 개구 면적으로 정규화한 높이, 중앙·외곽 위치별 단면, 접점·Shield 위치, 전처리 후 대기 시간을 같은 좌표로 받습니다.',
  products:[['Lam Research SABRE 3D','RDL·도전성 Bump·TSV의 전해도금 용도를 공개한다.','https://www.lamresearch.com/ko/product/sabre-3d/'],['Applied Materials Nokota VMax 2 ECD','TSV와 미세 접속용 Cu 도금에 적용하며, Adaptive Pattern Tuning으로 패턴에 따른 전기장 분포를 조절한다고 설명한다.','https://ir.appliedmaterials.com/news-releases/news-release-details/applied-materials-introduces-new-systems-accelerate-dram-and']],
  sources:[['KIT · Cu 전해도금의 Faraday 식','Cu 몰질량·전자 수·밀도와 면적을 사용한 두께 환산을 참고했다. 실험 Recipe는 전용하지 않았다.','https://publikationen.bibliothek.kit.edu/1000162669/151441825']],chapter:4,asset:'EQ02'
 },
 exposure:{
  name:'Lithography',title:'NA를 키웠는데 Panel 외곽의 미세선이 먼저 무너지는 이유는?',
  intro:'Projection lens 바로 아래에 Resist 표면을 두고 초점을 맞춥니다. 중앙이 선명해져도 Panel 외곽에 높이차가 남으면 그곳의 패턴은 다른 초점면에서 인쇄됩니다. 해상도와 초점 허용폭이 NA에 얼마나 다르게 반응하는지 보세요.',
  flow:'Resist를 형성하고 기준 마크와 높이 지도를 읽습니다. Projection stepper는 Reticle 패턴을 렌즈로 투영합니다. Maskless direct imaging은 디지털 패턴으로 노광하며 Stage와 초점 추종이 중요합니다. 노광·현상 후 상부 CD와 바닥 개구를 함께 측정합니다.',
  principle:'같은 파장에서 더 큰 회절각을 받으면 미세 공간 주파수를 전달할 수 있습니다. 동시에 Defocus가 만드는 파면 위상 오차도 커집니다. 투영 광학계의 근사에서 동일한 공정 계수를 유지하면 NA를 두 배로 할 때 CD는 절반, 초점 여유는 4분의 1이 됩니다.',
  formula:'CD = k₁ λ / NA　·　|Δz|max = k₂ λ / NA²',
  conditions:'가상 365 nm 투영 노광, k₁ = 0.60, k₂ = 0.50. 여기서 두 번째 수치는 최적 초점의 한쪽 여유이며 전체 구간은 두 배입니다. 도면의 외곽 초점 오차는 2 µm입니다. Resist 감도·Dose·현상·LDI의 픽셀과 스캔 방식은 모형 범위 밖입니다.',
  glossary:['Focus–Exposure Matrix', '동일 패턴을 초점과 Dose의 격자로 노광한 시편입니다. 바닥 CD가 허용 범위에 드는 조합을 표시하면 위치별 공정창을 비교할 수 있습니다.'],
  diagnosis:['Panel 외곽에서만 개구 바닥이 좁습니다.','Defocus 외에도 막 두께, 반사, Dose와 현상 전달 차이가 바닥 CD를 바꿉니다.','중앙·외곽에서 동일 패턴의 Focus–Exposure Matrix를 얻습니다. 높이 보정 뒤 양쪽의 공정창 중심이 겹치는지, 상부와 하부 CD가 함께 회복되는지 봅니다.'],
  request:'같은 Resist·막 두께·Panel 지지 상태의 초점 지도, 위치별 Overlay와 현상 후 바닥 CD를 요구합니다. 직접 기록은 필드 이음부, 투영 방식은 Shot 경계도 포함합니다.',
  products:[['Onto Innovation JetStep X500','Panel용 대면적 노광 필드의 Lithography system을 공개한다.','https://investors.ontoinnovation.com/news/news-details/2023/Onto-Innovation-Launches-U.S.-Applications-Center-of-Excellence-Focused-on-Panel-Level-Packaging/default.aspx'],['Heidelberg Instruments MLA 150','Maskless laser writing과 실시간 Air-gauge 또는 광학 Auto-focus 옵션을 공개한다.','https://heidelberg-instruments.com/product/mla150/']],
  sources:[['ASML · Rayleigh criterion','투영 노광 해상도 식의 파장·NA 의존성.','https://www.asml.com/en/technology/lithography-principles/rayleigh-criterion'],['UC Berkeley · Lithography','초점 여유를 ±k₂λ/NA²로 두는 표기 참조.','https://optoelectronics.eecs.berkeley.edu/ThesisJaione.pdf']],chapter:4,asset:'EQ03'
 },
 cmp:{
  name:'CMP',title:'Cu가 제거된 뒤에도 연마하면 어느 기준면이 먼저 내려갈까요?',
  intro:'CMP 뒤에 움푹 파인 Cu가 보입니다. Stylus를 넓은 Field에서 패턴 안으로 옮겨 보세요. 주변 절연막 전체가 낮아진 양과 그 안에서 Cu만 더 낮아진 양을 따로 읽을 수 있습니다.',
  flow:'Carrier가 시편을 Pad에 누르고 Platen과 Carrier의 상대 운동이 Slurry를 접촉면에 공급합니다. 표면 화학 반응과 입자·Pad의 기계 작용이 재료를 제거합니다. End point 신호를 읽은 뒤 다른 위치에 남은 Cu를 제거하려고 추가 연마하는 동안 먼저 노출된 영역도 계속 닳습니다.',
  principle:'같은 국부 압력과 속도에서도 재료와 패턴 폭, Pad 변형에 따라 제거율은 달라집니다. 패턴 내부 절연막에서 Cu 상면까지의 차를 Dishing으로, 먼 Field 절연막에서 패턴 내부 절연막까지의 차를 Erosion으로 정의합시다. 기준면을 더하면 Field에서 Cu까지의 총 단차가 됩니다.',
  formula:'Dishing = (R_Cu − R_local) t　·　Erosion = (R_local − R_field) t',
  conditions:'가상 Cu/절연막 Coupon이 동시에 평탄하게 노출된 시점부터 계산합니다. 유효 후연마 제거율은 각각 1.5, 0.5, 0.2 nm/s로 가정했습니다. 실제 제거율은 Blanket과 패턴에서 달라지며 Pad 수명, Slurry 조성과 하중에 따라 다시 측정해야 합니다.',
  glossary:['Over-polish', '특정 위치가 Clear된 뒤 그 위치에서 추가로 연마가 진행되는 구간입니다. 시편 전체에 한 가지 시간을 적용해도 위치별 Clear 시점은 다를 수 있습니다.'],
  diagnosis:['평균 제거량은 맞지만 넓은 Cu Land가 낮습니다.','Cu 내부의 국부 함몰과 패턴 영역 전체의 침하가 섞일 수 있습니다. 시작막 불균일도 Endpoint 도달 시점을 바꿉니다.','폭과 밀도가 다른 Test key를 두고 Field에서 Cu를 가로지르는 높이 프로파일을 연마 전후에 얻습니다. 잔류 Cu 지도와 함께 Over-polish 시간을 나눠 비교합니다.'],
  request:'Endpoint 원신호, 패턴별 Clear 시점, 동일 위치의 Dishing과 Erosion 정의 및 반복 분포를 받습니다. 세정 뒤 잔류 입자와 스크래치도 기록합니다.',
  products:[['Applied Materials Reflexion LK','다단 Platen과 in-situ Endpoint, 연마 후 세정 구성을 공개한다.','https://www.appliedmaterials.com/us/en/product-library/reflexion-lk-cmp.html'],['EBARA F-REX','Wafer 표면용 CMP 플랫폼을 공개한다. 비교 시 패턴 시편과 Endpoint 옵션을 명시한다.','https://www.ebara.com/global-en/products/FREX/']],
  sources:[['Vlassak group · CMP pattern model','선폭·패턴 밀도·압력·선택비가 Dishing과 Erosion에 미치는 영향을 다룬다.','https://projects.iq.harvard.edu/files/vlassakgroup/files/16-m4-6.pdf']],chapter:5,asset:'EQ04'
 },
 bonding:{
  name:'Bonding',title:'Head의 하중이 목표에 닿았는데 외곽 Bump에는 왜 틈이 남을까요?',
  intro:'한쪽 끝의 Bump가 먼저 닿으면 Load cell이 힘을 읽기 시작합니다. 반대쪽 끝은 여전히 떨어져 있을 수 있습니다. 작은 각도 차가 Die 폭을 가로지르며 얼마의 높이 차로 누적되는지 봅시다.',
  flow:'Vision이 기준 마크의 XY와 회전을 맞추고 Head가 Z 방향으로 접근합니다. Stage·Head의 가열, 접촉 감지, 하중 유지, 냉각과 Release를 거칩니다. Solder cap을 쓰는 TCB에서는 계면 온도 이력과 젖음, 냉각 중 변위를 함께 확인합니다.',
  principle:'기울기 θ가 남은 두 평면의 양 끝 높이 차는 L tan θ입니다. 먼저 닿은 쪽의 기준으로 Head가 일정 거리 더 접근한다고 가정하면 늦은 쪽 간격을 구할 수 있습니다. 실제 조립에서는 힘이 이미 닿은 접점과 지그를 변형시키므로 이 계산은 강체 기하의 비교값입니다.',
  formula:'Δh = L tan θ　·　g = max(0, Δh − δ)',
  conditions:'가상 Die 폭 8 mm, 첫 접촉 뒤 접근량 δ = 2 µm, 동일 Bump 높이. 도면의 Tilt와 Gap을 과장했습니다. 평균 하중 F와 접촉 면적이 있어야 압력을 추정할 수 있고 실제 Bump별 분배에는 변형 모델이 필요합니다.',
  glossary:['Coplanarity', '같은 평면에 있어야 할 접점들의 높이 편차입니다. Head 기울기와 Bump 높이 편차를 구분하려면 시편 회전 전후를 동일 좌표계에서 비교합니다.'],
  diagnosis:['온도 설정과 총 하중은 같은데 한쪽 가장자리에서만 간헐 Open이 납니다.','Head tilt 외에도 시편 자체 휨과 접합면 온도 지연·표면 상태가 편측 미접촉 또는 미젖음을 만들 수 있습니다.','같은 Coupon을 180° 돌려 불량 방향이 장비 좌표를 따르는지 봅니다. 양끝 Z 이력, 접합면 근처 온도, Force–displacement와 Chain 저항을 같은 시간축에 남깁니다.'],
  request:'정렬 후 가열 중 XY drift, Head·Stage 평행도, 실제 접합면 온도 교정과 하중 분해능을 같은 Die 크기에서 비교합니다.',
  products:[['Besi 9800 TC next','Vision과 하중 제어, Micro-inert chamber를 포함한 TCB 구성을 공개한다.','https://www.besi.com/products-technology/product-details/product/9800-tc-next/'],['Finetech FINEPLACER pico 2','제품 자료의 Bonding force module과 Head 구성을 확인할 수 있다.','https://finetech.de/wp-content/uploads/2022/11/Product-Information_pico2_rev1.0.1_EN_web-1.pdf']],
  sources:[['imec · Fan-out packaging','Embedded bridge 조립에서 TCB를 적용한 공개 사례다.','https://www.imec-int.com/en/imec-magazine/imec-magazine-june-2019/a-new-approach-to-fan-out-wafer-level-packaging']],chapter:6,asset:'EQ05'
 }}
