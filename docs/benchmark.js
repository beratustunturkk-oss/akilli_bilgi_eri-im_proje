// Reproducible benchmark, shared between browser and Node.
function benchmark(engine, cases){
 return ['ltc.ntc','nnc.atc','basic'].flatMap(mode=>[true,false].map(norm=>{
 let p=0,rec=0,ap=0;
 for(const c of cases){const results=engine.search(c.q,mode,norm).slice(0,10),relevant=engine.docs.filter(d=>d.category===c.category).length;let hits=0,sum=0;results.forEach((d,i)=>{if(d.category===c.category){hits++;sum+=hits/(i+1)}});p+=hits/10;rec+=hits/relevant;ap+=sum/Math.min(10,relevant)}
 return {mode,norm,precision10:p/cases.length,recall10:rec/cases.length,map10:ap/cases.length};
 }));
}
if(typeof module!=='undefined')module.exports={benchmark};