export const observations:Record<string,string>={
  stable:'안정',intermittent:'간헐 Open',open:'Open',
  continuous:'연속 접촉',gap:'국부 틈',nonwet:'미젖음 관찰'
}
export const guide = [
  ['coupon · rows · cols','한 파일에 한 Coupon을 넣습니다. 직사각형 전체 크기는 최대 26행 × 40열입니다. 물리적 빈자리도 누락으로 표시합니다.'],
  ['id · row · col · flip','Die에서 내려다본 좌상단이 A1입니다. 오른쪽으로 열 번호가, 아래로 행 문자가 증가합니다. id는 정합 후 주소입니다. 원본 row와 col은 1부터 셉니다. none은 그대로, LR은 좌우, UD는 상하 반전합니다. 같은 검사에는 한 방향만 씁니다.'],
  ['datum · condition','datum은 정합한 공통 기준면 ID입니다. condition은 높이 측정부터 열간 구속·온도, 전기 검사와 절단 방향까지 정의한 시험 절차 ID입니다. 두 ID와 coupon은 영문·숫자로 시작하는 48자 이내의 영문·숫자·점·밑줄·하이픈을 사용합니다. 실제 조건의 일치는 직접 확인하세요.'],
  ['kind · value','한 지점에 네 행을 씁니다. height는 접합 전 돌출 높이, gap은 열간 상대 간격 변화로 벌어지면 양수입니다. electrical은 stable / intermittent / open, section은 continuous / gap / nonwet입니다. 독립적으로 위치를 식별할 수 있는 측정만 넣으세요.'],
  ['unit · U · k','높이와 Gap에는 nm 또는 um, 같은 단위의 양의 확장불확도 U, 양의 포함인자 k를 적습니다. 도통과 단면은 세 칸 모두 비웁니다. 소수점은 점을 씁니다. 필드 안의 쉼표와 줄바꿈은 지원하지 않습니다.']
]
