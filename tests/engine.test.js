const test=require('node:test'),assert=require('node:assert/strict');const {Engine,counts}=require('../docs/engine.js');const {corpus}=require('../docs/data.js');const e=new Engine(corpus);
test('Turkish tokenization',()=>assert.equal(counts('BİLGİ bilgi').get('bilgi'),2));
test('empty and unknown queries',()=>{assert.deepEqual(e.search(''),[]);assert.deepEqual(e.search('xyzzy'),[])});
test('relevant result',()=>assert.equal(e.search('arama motoru tf idf')[0].category,'Bilgi erişimi'));
test('normalized score range',()=>{for(const m of ['ltc.ntc','nnc.atc','basic'])for(const d of e.search('robot sensör',m))assert.ok(d.score<=1+1e-12&&d.score>0)});
test('stable sorting',()=>{const r=e.search('veri');assert.ok(r.every((d,i)=>!i||r[i-1].score>=d.score))});