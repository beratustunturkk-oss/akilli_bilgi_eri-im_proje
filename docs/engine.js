const tokenize=s=>s.toLocaleLowerCase('tr').match(/[\p{L}\p{N}]+/gu)||[];
function counts(s){const m=new Map();for(const t of tokenize(s))m.set(t,(m.get(t)||0)+1);return m}
class Engine{
constructor(docs){this.docs=docs;this.raw=docs.map(d=>counts(d.title+' '+d.text));this.df=new Map();for(const m of this.raw)for(const t of m.keys())this.df.set(t,(this.df.get(t)||0)+1);this.cache=new Map()}
vector(m,s,normalize=true){const v=new Map(),max=Math.max(1,...m.values());for(const [t,f] of m){if(!this.df.has(t))continue;let w=s[0]==='l'?1+Math.log10(f):s[0]==='a'?.5+.5*f/max:f;if(s[1]==='t')w*=Math.log10(this.docs.length/this.df.get(t));if(w)v.set(t,w)}const n=Math.sqrt([...v.values()].reduce((a,b)=>a+b*b,0));if(normalize&&s[2]==='c'&&n)for(const [t,w] of v)v.set(t,w/n);return v}
search(q,mode='ltc.ntc',normalize=true){const [d,s]=mode==='basic'?['ntc','ntc']:mode.split('.');const key=d+normalize;if(!this.cache.has(key))this.cache.set(key,this.raw.map(m=>this.vector(m,d,normalize)));const query=this.vector(counts(q),s,normalize);return this.cache.get(key).map((v,i)=>({...this.docs[i],score:[...query].reduce((a,[t,w])=>a+w*(v.get(t)||0),0)})).filter(d=>d.score>0).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id))}
}
if(typeof module!=='undefined')module.exports={Engine,counts};