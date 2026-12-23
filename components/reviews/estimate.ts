export type Terms = {area:number;rent:number;years:number;increase:number;cam:number;deposit:number;free:number;allowance:number;build:number};
export function estimate(x:Terms, annual:boolean){
  if(Object.values(x).some(n=>!Number.isFinite(n)||n<0||n>1e10) || x.rent<=0 ||
    (annual && !x.area) || !Number.isInteger(x.years)||x.years<1||x.years>50||
    !Number.isInteger(x.free)||x.free>12*x.years||x.increase>100)
    throw new Error("Check the amounts, term and free months.");
  const cents=(n:number)=>Math.round(n*100);
  const monthly=annual ? x.area*x.rent/12 : x.rent;
  let base=0, extras=0;
  const rows=Array.from({length:x.years},(_,i)=>{
    const paid=12-Math.min(12,Math.max(0,x.free-12*i));
    const rent=cents(monthly*(1+x.increase/100)**i*paid);
    const cam=cents(x.cam*12);
    base+=rent;extras+=cam;
    return {year:i+1,rent,cam,total:rent+cam};
  });
  const netBuild=Math.max(0,cents(x.build)-cents(x.allowance));
  const upfront=cents(x.deposit)+netBuild+cents(x.cam)+(x.free?0:cents(monthly));
  const total=base+extras+netBuild;
  if(!Number.isSafeInteger(total+upfront))throw new Error("Check the scale of the amounts entered.");
  return {rows,base,extras,netBuild,upfront,total};
}
