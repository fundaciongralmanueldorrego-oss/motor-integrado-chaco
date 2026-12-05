import assert from 'node:assert/strict';
import {makePlan,supervision} from '../functions/lib/supervisor.mjs';
const now=Date.parse('2026-12-05T20:02:00Z'),checked_at=new Date(now).toISOString();
const payload={schema_version:1,checked_at,monitor_stale:false,systems:['OPGC','MOP','SIO','BEPP'].map(system=>({system,state:system==='SIO'?'error':'ok',checked_at}))};
const plan=await supervision(async()=>Response.json(payload),now);assert.equal(plan.state,'available');assert.equal(plan.search_order[0],'data');assert.equal(plan.search_order.length,6);assert(plan.warnings.some(x=>x.includes('SIO')));
const stale=makePlan({...payload,monitor_stale:true},now);assert.equal(stale.state,'unverified');assert(stale.systems.every(x=>x.state==='unknown'));
const missing=makePlan({...payload,systems:[]},now);assert.equal(missing.state,'unverified');
const failed=await supervision(async()=>new Response('',{status:503}),now);assert.equal(failed.state,'unverified');assert.equal(failed.search_order.length,6);assert(failed.error.includes('503'));
console.log('OK: Supervisor, prioridades, estado obsoleto, cobertura incompleta y fallo HTTP simulado.');
