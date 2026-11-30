import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {onRequestGet} from './opgc-local/route.mjs';
import {collect,analyse,parse} from '../public/lib/core.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const sqlite=new DatabaseSync(':memory:');
sqlite.exec(read('./opgc-local/schema.sql'));sqlite.exec(read('./opgc-local/seed.sql'));
// Registro exclusivamente sintético para probar el transporte de resultados; no es evidencia jurídica.
sqlite.prepare('INSERT INTO documents(id,source_id,title,type,jurisdiction,municipality,categories,url,summary) VALUES(?,?,?,?,?,?,?,?,?)').run('TEST-PAV','test','Pavimentación de calles — registro sintético','Ordenanza','municipal','Resistencia','infraestructura','https://example.org/test','Registro de prueba, no norma real.');
const DB={prepare(sql){let values=[];return {bind(...args){values=args;return this},async first(){return sqlite.prepare(sql).get(...values)},async all(){return {results:sqlite.prepare(sql).all(...values)}}}}};
const adapter=async url=>{const u=new URL(url);if(u.hostname==='opgc-chaco.pages.dev')return onRequestGet({request:new Request(url),env:{DB},params:{route:u.pathname.split('/').slice(3)}});const n=u.hostname.split('-')[0].toUpperCase();return Response.json(JSON.parse(read(`../public/data/${n}.json`)));};
const result=await collect('pavimentación',adapter);
assert.equal(result.OPGC.state,'ok');assert(result.OPGC.items.some(x=>x.id==='TEST-PAV'));
for(const [n,c] of [['MOP',8],['SIO',418],['BEPP',12]])assert.equal(result[n].items.length,c);
const r=analyse('pavimentación','Resistencia',result);assert(r.evidence.some(x=>x.id==='TEST-PAV'));assert(r.alternatives.some(x=>x.case.includes('Pavimentación')));assert(r.findings.some(x=>x.rule.startsWith('GAP-01')));
assert.equal(parse('BEPP',{schema_version:1,items:[{id:'test',title:'test',url:'https://example.org',evidence_status:'candidate'}]}).length,0);
console.log('OK: integración local con API OPGC original, SQLite/FTS5, tres JSON reales de los ZIP y norma sintética de prueba. No es una prueba de producción.');
