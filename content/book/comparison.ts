import type {Machine} from '../../src/models/equipment'
import type {Dataset} from '../../src/models/comparison'

export const guidance = {
  tool:['장비 좌표에서만 일치','회전 뒤에도 같은 Stage 위치에서 값이 재현됩니다. 같은 방향으로 설치된 측정기 자체의 편향도 확인하세요.'],
  sample:['시편 좌표에서만 일치','시편을 되돌려 겹칠 때만 값이 재현됩니다. 같은 Mask의 패턴 분포와 가공 전 시편 지도를 먼저 대조하세요.'],
  ambiguous:['두 좌표 모두 일치','균일한 분포와 중심 대칭인 분포는 180° 회전으로 구별하기 어렵습니다. 중심을 옮겨 장착하거나 비대칭 Test key로 다시 비교하세요.'],
  mixed:['두 좌표 모두 불일치','시편 간 차이, 시간에 따른 Drift, 좌표 오등록이 함께 섞일 수 있습니다. Fiducial과 원점부터 확인하고 기준 시편을 사이에 넣어 반복 측정하세요.']
}
export const references=[
  ['NIST · Randomized block designs','https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm'],
  ['NIST · Expanded uncertainty','https://physics.nist.gov/cuu/Uncertainty/coverage.html']
]
type Exercise={
  asset:string,metric:string,english:string,datum:string,material:string,
  intro:string,fixed:string,tool:string,sample:string,disprove:string,
  u:number, a:number[],b:number[],target:'tool'|'sample'|'ambiguous'|'mixed'
}
export const exercises:Record<Machine,Exercise>={
  plating:{
    asset:'CM01',metric:'Pillar Cu 두께',english:'Plated Cu thickness',datum:'SeedTop',material:'Cu_Glass',
    intro:'오른쪽 Pillar가 더 높습니다. 정류기의 총전하는 같았습니다. 접점이 있는 쪽에 전류가 몰렸을까요, 아니면 Mask 오른쪽의 개구 면적이 달랐을까요?',
    fixed:'동일한 Glass 위 Cu Seed와 PR Mold, 총전하와 교반 조건을 사용합니다. 도금 직후 Seed 상면부터 Cu 상면까지 측정합니다.',
    tool:'접점 위치만 바꾸고 면적당 전하와 두께 분포가 접점을 따라 움직이는지 확인합니다. Shield와 유량은 고정합니다.',
    sample:'현상 직후 바닥 개구 면적과 Seed 면저항을 같은 좌표에서 측정합니다. 같은 전하라도 실제 노출 면적이 작으면 더 두꺼워질 수 있습니다.',
    disprove:'접점 이동 후에도 편차가 Mask 좌표에 남으면 접점만으로 설명하기 어렵습니다. 같은 설계의 Dummy 패턴으로 개구 밀도를 맞춰 다시 비교합니다.',
    u:.10,a:[9.2,9.8,11.1,9.3,10,11.2,9.1,9.9,11],b:[10,10.1,10.8,9.9,10,10.7,10.1,10.1,10.9],target:'sample'
  },
  exposure:{
    asset:'CM02',metric:'현상 후 바닥 CD',english:'Resist bottom CD',datum:'ResistBase',material:'PR_Cu',
    intro:'웨이퍼 노광에서 얻던 Focus–Exposure Matrix를 Panel 위 아홉 지점으로 옮겨 봅시다. 같은 Dose에서 바닥 개구가 좁은 자리가 회전 후 어디로 가는지 추적합니다.',
    fixed:'동일 PR 두께와 반사층, 개구 설계, Dose와 현상 시간을 적용합니다. 현상 뒤 같은 절단 방향에서 PR 바닥의 열린 폭을 읽습니다.',
    tool:'Chuck 위에서 높이 지도를 재고 초점 보정 전후의 바닥 CD를 비교합니다. 위치별 Dose 균일도도 별도 측정합니다.',
    sample:'노광 전 PR 두께와 반사층 분포를 Mask 기준으로 겹칩니다. 같은 Test key의 상부와 하부 CD를 함께 기록합니다.',
    disprove:'높이 보정을 해도 최적 초점 위치와 CD가 함께 회복되지 않으면 Defocus 단독 가설을 재검토합니다.',
    u:.04,a:[3.8,3.85,3.9,4.1,4.15,4.2,4.15,4.2,4.25],b:[3.8,4,3.8,4,4.2,4,3.8,4,3.8],target:'ambiguous'
  },
  bonding:{
    asset:'CM03',metric:'접점 잔류 Gap',english:'Residual joint gap',datum:'MatingPad',material:'Cu_Solder',
    intro:'Head의 총하중은 같지만 한쪽 접점에 틈이 남았습니다. 시편을 180° 돌려도 장비 오른쪽에 틈이 남으면 어떤 기준면부터 확인해야 할까요?',
    fixed:'Cu Pillar와 Solder cap이 있는 동일 설계의 시편을 사용합니다. 열간 유지 종료 직전 접합면 사이의 수직 간격을 동일 하중·온도·시점에서 측정한다고 가정합니다.',
    tool:'평탄 기준편을 넣어 열간 Head 평행도를 확인하고 지지 조건만 바꿉니다. 양끝 Z와 하중 이력, 계면 온도도 동기화합니다.',
    sample:'가열 전 Bump 높이와 가열 중 Warpage를 같은 시편 좌표에 겹칩니다. 한쪽만 낮은지, 전체가 휘는지 구분합니다.',
    disprove:'평행도 교정 후에도 Gap이 시편과 같이 돌면 Head 기울기 외에 Bump와 지지면을 확인합니다. Gap이 0이어도 젖음과 전기 연속성은 따로 검사합니다.',
    u:.12,a:[0,.9,1.9,0,1,2,0,1.1,2.1],b:[0,.2,1.3,0,.3,1.4,0,.1,1.35],target:'mixed'
  },
  sputter:{
    asset:'CM04',metric:'TGV 측벽 Seed 두께',english:'TGV wall seed',datum:'MidWall',material:'Cu_TGV',
    intro:'평면 저항이 비슷해도 TGV 내부의 얇은 지점은 달라질 수 있습니다. 각 Hole의 중간 깊이에서 서로 마주보는 두 벽의 평균 두께를 비교합니다.',
    fixed:'동일 두께의 Glass와 같은 Hole profile, 전처리, 증착 시간을 적용합니다. 같은 직경 방향으로 단면을 만들고 두 벽의 법선 방향 두께를 평균합니다.',
    tool:'평면 Witness와 깊이별 단면을 함께 배치합니다. 회전 유무만 바꿔 위치 의존성이 줄어드는지 확인합니다.',
    sample:'초기 Hole 단면의 Taper와 허리 폭을 측정합니다. 작은 개구가 시편의 얇은 Seed 위치와 겹치는지 봅니다.',
    disprove:'평균 두께가 회복돼도 한쪽 벽의 국부 단절은 남을 수 있습니다. 두 벽 최솟값과 도금 전 연속성을 따로 봅니다.',
    u:.004,a:[.04,.06,.08,.05,.07,.09,.06,.08,.10],b:[.08,.09,.11,.08,.09,.11,.08,.09,.11],target:'sample'
  },
  cmp:{
    asset:'CM05',metric:'Cu Dishing 깊이',english:'Cu dishing',datum:'LocalDielectric',material:'Cu_Dielectric',
    intro:'넓은 Cu의 중앙이 주위보다 낮습니다. 기준점을 멀리 잡으면 패턴 영역의 Erosion까지 합쳐집니다. 여기서는 바로 옆 절연막을 기준으로 읽습니다.',
    fixed:'Cu와 절연막의 재료, 추가 연마 시간, Pad와 Slurry 이력을 맞춥니다. 같은 Land 양옆의 국부 절연막 평균 높이에서 중앙 Cu 높이를 뺍니다. 함몰만 다룹니다.',
    tool:'Carrier zone 하중 또는 Pad 상태 한 가지를 바꿉니다. 같은 폭의 Key에서 잔류 Cu와 Clear 시점도 기록합니다.',
    sample:'같은 폭의 Land를 패턴 밀도별로 나눠 비교하고 멀리 떨어진 Field 대비 Erosion을 따로 읽습니다.',
    disprove:'Field 기준 단차만 변하고 국부 Dishing은 같다면 주변 절연막의 침하부터 확인합니다. Cu 돌출은 부호가 있는 별도 프로파일로 다룹니다.',
    u:.003,a:[.02,.025,.03,.03,.035,.04,.04,.045,.05],b:[.03,.025,.04,.03,.02,.04,.03,.025,.04],target:'tool'
  }
}

export function example(kind:Machine):Dataset {
  const {a,b,target,material,datum,u}=exercises[kind]
  const reverse=(row:number[])=>[...row].reverse()
  const turned=target==='sample'?reverse(b):[...b]
  if(target==='mixed') turned[4]+=1
  const first=kind==='exposure'||kind==='cmp'?reverse(a):a
  return {mask:'TestKey01',material,datum,uncertainty:String(u),
    grid:{A0:a.map(String),A180:first.map(String),B0:b.map(String),B180:turned.map(String)}}
}
