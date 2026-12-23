import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";
const src=readFileSync(new URL("../components/reviews/estimate.ts",import.meta.url),"utf8");
const js=ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {estimate}=await import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));
const terms={rent:8000,area:4000,cam:2000,years:5,increase:3,free:0,deposit:16000,allowance:0,build:0};
test("annual PSF and monthly amounts agree to the cent",()=>{
 const a=estimate(terms,false);
 assert.deepEqual(a,estimate({...terms,rent:24},true));
 assert.equal(a.total,62967704);
 assert.equal(a.upfront,2600000);
 assert.equal(a.rows.length,5);
});
test("free rent spans years, CAM continues, buildout counted once",()=>{
 const a=estimate({...terms,free:14,build:60000,allowance:25000},false);
 assert.equal(a.rows[0].total,2400000);
 assert.equal(a.rows[1].rent,8240000);
 assert.equal(a.upfront,5300000);
 assert.equal(a.total,a.base+12000000+3500000);
 assert.equal(estimate({...terms,allowance:50000},false).netBuild,0);
});
test("reject invalid terms",()=>{
 for(const bad of [{area:0},{rent:0},{cam:-1},{years:0},{years:1.5},{free:61},{increase:Infinity}])
   assert.throws(()=>estimate({...terms,...bad},true));
});
