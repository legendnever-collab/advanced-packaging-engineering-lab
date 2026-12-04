// Coordinates in µm, die side. The artificial flaw is an ellipse on the joint plane.
export type Setting={site:'A3'|'B2',corner:number,axis:'X'|'Y',cut:'X'|'Y',offset:number,tilt:number,na:number,gate:number,shift:number}
export const initial:Setting={site:'A3',corner:0,axis:'X',cut:'X',offset:0,tilt:0,na:0.5,gate:60,shift:0}
export function inspect(s:Setting){
  const {site,axis,cut,offset,tilt,na,gate,shift}=s
  if(![offset,tilt,na,gate,shift].every(Number.isFinite)||Math.abs(offset)>12||Math.abs(tilt)>30||na<0.2||na>0.9||shift<0||shift>12||gate<12||gate>100) throw RangeError('Outside example bounds')
  const flaw=site==='A3', [x,y]=s.corner===0?[6,-4]:[-5,4], [rx,ry]=axis==='X'?[5,2]:[2,5]
  const [along,across,a,b]=cut==='X'?[x,y,rx,ry]:[y,x,ry,rx]
  const d=(offset-across)/b
  const width=flaw&&Math.abs(d)<1?2*a*Math.sqrt(1-d*d):0
  const tangent=flaw&&Math.abs(d)===1
  const pad=Math.sqrt(16**2-offset**2)
  const res=0.61*0.55/na, dx=24*Math.tan(tilt*Math.PI/180)
  const distance=Math.abs(dx-x)
  const overlap=distance>=7+rx?'분리':distance+rx<=7?'전체 중첩':'부분 중첩'
  const surface=18+shift,target=60+shift,back=88+shift
  const gated=(v:number)=>Math.abs(gate-v)<=6
  const hit=gated(target),wrong=gated(surface)||gated(back)
  const rows=[
    '표면 기준점만 관찰 가능 · 매립 계면은 미판정',
    flaw?'하부 Cu와 관심 영역의 기하학적 '+overlap+' · 틈 검출 여부는 미판정':'B2 대조점 · 투영만으로 건전성 판정 불가',
    wrong?'다른 계면의 Echo 포함 · 미판정':!hit?'목표 Echo가 Gate 밖 · 미판정':flaw?'국부 반사 증가 · 계면 불연속 후보':'기준 반사만 관찰 · 미세 결함 배제 불가',
    width>0?'가상 틈과 교차 · 단면 폭 '+width.toFixed(2)+' µm':tangent?'경계에 접함 · 유한 폭 미관찰':'절단면에서 틈 미관찰 · 다른 위치는 미판정'
  ]
  return {flaw,x,y,rx,ry,along,across,width,tangent,pad,res,dx,overlap,surface,target,back,hit,wrong,rows}
}
