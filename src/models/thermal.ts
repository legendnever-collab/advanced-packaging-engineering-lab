export function mismatch(cu:number,glass:number,deltaT:number,lengthMm:number){
 if(![cu,glass,deltaT,lengthMm].every(Number.isFinite)||lengthMm<=0)return null;
 const strain=(cu-glass)*deltaT;
 const length=strain*lengthMm/1000;
 return Number.isFinite(strain)&&Number.isFinite(length)?{strain,length}:null;
}
