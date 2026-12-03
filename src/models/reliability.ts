// Free, equal-length specimens. Strain in µm/m, dimensions in mm, µm and °C.
export type Pair = {glass:number,cold:number,hot:number,tg:number}
export function free(pair:Pair,from:number,to:number,mm:number){
  const {glass,cold,hot,tg}=pair
  if(![glass,cold,hot,tg,from,to,mm].every(Number.isFinite)||mm<=0)return null
  const lo=Math.min(to,tg)-Math.min(from,tg)
  const hi=Math.max(to,tg)-Math.max(from,tg)
  const below=(cold-glass)*lo,above=(hot-glass)*hi
  const strain=below+above,um=strain*mm/1000
  return [below,above,strain,um].every(Number.isFinite)?{below,above,strain,um}:null
}
// A separate, uniaxial elastic bar. Positive tension, negative compression.
export function barStress(gpa:number,blocked:number){
  if(!Number.isFinite(gpa)||gpa<=0||!Number.isFinite(blocked)||blocked<0||blocked>1)return null
  return -gpa*blocked // imposed free strain +1000 µm/m times 1000 MPa/GPa
}
