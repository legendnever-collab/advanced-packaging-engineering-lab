export const machines = ['sputter','plating','exposure','cmp','bonding'] as const
export type Machine = typeof machines[number]
export const controls = {
  sputter: {label:'Cu 입사각 · 표면 법선 기준',unit:'°',min:5,max:55,step:1,base:10,trial:35},
  plating: {label:'외곽 구역에 흐른 전하의 비율',unit:'%',min:30,max:70,step:1,base:50,trial:65},
  exposure: {label:'투영 렌즈의 NA',unit:'',min:0.15,max:0.50,step:0.01,base:0.20,trial:0.40},
  cmp: {label:'국부 Cu 노출 완료 후 추가 연마 시간',unit:'s',min:0,max:60,step:1,base:10,trial:40},
  bonding: {label:'Head와 Stage 사이 잔류 기울기',unit:'mrad',min:0,max:1,step:0.05,base:0.10,trial:0.60}
} as const

type Reading = {label:string,value:number,unit:string,digits:number}
function reading(label:string,value:number,unit:string,digits=2): Reading {
  return {label,value,unit,digits}
}
export function readings(kind:Machine,input:number): Reading[] {
  const limits=controls[kind]
  if(!Number.isFinite(input)||input<limits.min||input>limits.max) throw RangeError('Outside lesson range')
  switch(kind){
    case 'sputter': {
      const ratio=Math.tan(input*Math.PI/180)
      return [reading('한쪽 벽의 가시 깊이',Math.min(100,40/ratio),'µm',1),reading('가시 벽 / 평면 유입량',ratio,'배')]
    }
    case 'plating': {
      const perCoulomb=63.55*1e4/(2*96485*8.96)
      return [reading('중앙 Cu 두께',12*(1-input/100)*perCoulomb,'µm'),reading('외곽 Cu 두께',12*(input/100)*perCoulomb,'µm')]
    }
    case 'exposure':
      return [reading('분해 CD 추정',0.60*0.365/input,'µm'),reading('한쪽 초점 여유',0.50*0.365/input**2,'µm')]
    case 'cmp':
      return [reading('Cu Dishing',input*(1.5-0.5),'nm',1),reading('영역 Erosion',input*(0.5-0.2),'nm',1)]
    case 'bonding': {
      const height=8000*Math.tan(input/1000)
      return [reading('양 끝 높이 차',height,'µm'),reading('2 µm 추가 접근 후 늦은 쪽 틈',Math.max(0,height-2),'µm')]
    }
  }
}
