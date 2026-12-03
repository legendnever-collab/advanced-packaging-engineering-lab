export const title='지지를 보강했는데 왜 Open이 남았을까?'
export const subject='Virtual Process Lab · 2×2 요인실험'
export const cases=[
  ['지지 효과 약화','기준 보관에서는 외곽 지지로 Open이 크게 줄지만 공기 노출군에서는 감소 폭이 작다. Gap이 모두 줄어도 전기적 개선은 표면 이력에 따라 달라진다.','노출군과 기준군의 젖음 시험 및 파단면을 비교한다. 지그 변경 후 계면 온도와 하중이 같았는지도 확인한다.'],
  ['평행한 반응','두 표면 이력에서 지지를 추가한 효과가 같다. 표면 이력에 따라 Open 수준은 달라지지만 지지 효과의 차이는 이 예시에서 0이다.','두 인자를 각각 관리할 가설을 세운다. 새로운 Lot에서도 평행한 경향이 반복되는지 확인한다.'],
  ['효과 역전','두 표면 이력에서 지지 효과의 부호가 반대다. 평균으로 상쇄된 A 효과만 보면 각 조건에서 일어난 변화를 놓친다.','일괄 지그 변경을 보류한다. 열전달, 접촉 압력과 노출 순서가 함께 바뀌지 않았는지 확인하고 독립 Lot에서 다시 비교한다.']
]
export const protocol=[
 ['실험 단위','Glass Interposer Coupon 하나에 한 조합만 배정한다. A3의 독립 Chain을 추적하고 B2를 위치 대조점으로 둔다. 같은 Coupon의 Pad 수나 Open 횟수를 독립 반복 수로 세지 않는다. [1]'],
 ['무작위 배정','각 Lot의 Coupon 8개에 네 조합을 두 번씩 무작위 배정한다. 그 뒤 Lot 안에서 실행 순서도 따로 섞는다. Lot 자체는 1 → 2 → 3 순서다. Lot와 장시간 Drift는 이 배치에서 분리할 수 없다. [2]'],
 ['고정 조건','동일 Cu Land와 Solder cap, 같은 세정·Flux, 보관 시간·온도·이슬점, Head 평행도, 가압 설정, 접합 열이력과 전기 판독 조건을 유지한다. 지그가 실제 하중과 온도를 바꾸면 기계적 지지 효과의 해석을 보류한다.'],
 ['간헐 Open','가상 10분 관찰창에서 A3의 독립 Chain이 도통에서 단절로 전환한 횟수다. 도통이 회복된 뒤의 새 단절만 다시 센다. 실제 시험 전에는 저항 임계값, 지속 시간, Sampling과 접촉 불량 제외 규칙을 정한다.'],
 ['Gap과 단면','접합 직전 같은 시각의 A3 간격에서 B2 간격을 뺀다. 양수면 A3가 더 벌어진 상태다. 전기 시험 후 같은 A3의 목표 단면에서 미젖음 의심 형상을 1 또는 0으로 기록한다. 단면을 놓쳤다면 0 대신 결측으로 남긴다.'],
 ['결측과 재검','원본 파형이 있으면 동일 규칙으로 다시 판독하고 같은 Coupon ID에 이력을 남긴다. 원본이 없으면 해당 응답의 균형 비교를 보류한다. 물리적 재시험은 열이력을 추가하므로 새 기록으로 분리한다.'],
 ['실제 배치의 제약','보관 분위기를 개별 Coupon마다 독립적으로 지정할 수 있다고 가정했다. 여러 시편이 한 챔버에서 동시에 처리되면 분위기의 실험 단위는 챔버 실행이다. 독립 챔버 반복과 분할구 설계를 검토한다. [1, 4]']
]
export const refs=[
 ['Penn State · STAT 502 §7.1','처리 조건을 독립적으로 부여하는 실험 단위와 그 안의 관측 단위를 구분했다.','https://online.stat.psu.edu/stat502/Lesson07'],
 ['NIST/SEMATECH · §5.3.3.2','Randomized block designs. 통제 가능한 산포 원인을 블록으로 묶고 각 블록에 처리 조합을 배치하는 근거다.','https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm'],
 ['Penn State · STAT 503 Lesson 6','2ᵏ Factorial Design. ±1 부호의 Yates 효과와 회귀계수의 배율을 구분한다. 수업의 Open 횟수와 단면 데이터는 자체 예시다.','https://online.stat.psu.edu/stat503/Lesson06'],
 ['Penn State · STAT 503 Lesson 14','Split-Plot Designs. 개별 시편과 묶음 처리의 무작위화 단위가 다를 때의 설계 참고용이다.','https://online.stat.psu.edu/stat503/Lesson14'],
 ['Králová 외 · Applied Surface Science 738 (2026) 166941','공개 초록과 Highlights에서 처리한 Cu의 보관 조건과 젖음 변화의 관련성을 참고했다. 이 연구의 표면처리와 측정값을 예시 Coupon에 전용하지 않았다.','https://doi.org/10.1016/j.apsusc.2026.166941'],
 ['imec · Interfacing silicon photonics for high-density co-packaged optics','광결합 정렬과 조립 수율의 관계를 참고했다. 아래 CPO 도면은 특정 업체의 구조나 허용오차를 나타내지 않는다.','https://www.imec-int.com/en/articles/interfacing-silicon-photonics-high-density-co-packaged-optics']
]
export const glossary=[
 ['Factor / Level','의도적으로 바꾸는 인자와 그 인자가 취하는 상태다. +와 −는 상태를 구분하는 부호다.'],
 ['Block','공통 산포 원인을 공유하는 묶음이다. 여기서는 같은 Lot 안에서 네 조합을 모두 비교한다.'],
 ['Simple effect','다른 인자의 한 수준을 고정한 채 비교한 변화량이다.'],
 ['Main effect','다른 인자의 두 수준에 같은 가중치를 준 평균 변화량이다.'],
 ['Interaction','다른 인자의 수준에 따라 효과가 달라지는 현상이다. 이 장은 원자료의 가산 척도에서 비교한다.'],
 ['Replicate / Retest','새로 처리한 독립 시편과 기존 시편의 재검을 구별한다.']
]
