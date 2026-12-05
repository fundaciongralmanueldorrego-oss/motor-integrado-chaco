// Coordinación de investigaciones: consulta de solo lectura al Supervisor.
const URL_SUPERVISOR="https://supervisor-chaco.profesorozunamartin.workers.dev/api/status";
const GROUPS={"OPGC":"official","MOP":"opinion","SIO":"data","BEPP":"academic"};
const ALL_GROUPS=["opinion","civil","media","official","academic","data"];
export function makePlan(snapshot,now=Date.now()){
  const rows=Array.isArray(snapshot?.systems)?snapshot.systems:[];
  const time=Date.parse(snapshot?.checked_at??'');
  const recent=snapshot?.monitor_stale===false&&Number.isFinite(time)&&now-time>=-60000&&now-time<=75*60000;
  const systems=Object.keys(GROUPS).map(system=>{
    const row=rows.find(x=>x?.system===system);
    const rowTime=Date.parse(row?.checked_at??'');
    const valid=recent&&Number.isFinite(rowTime)&&now-rowTime>=-60000&&now-rowTime<=75*60000&&['ok','partial','error'].includes(row?.state);
    const state=valid?row.state:'unknown';
    const alerts=Array.isArray(row?.alerts)?row.alerts.slice(0,30).map(x=>({code:String(x?.code??'unknown').slice(0,80),detail:String(x?.detail??'').slice(0,300)})):[];
    const connectors=Array.isArray(row?.connectors)?row.connectors.slice(0,100).map(x=>({name:String(x?.name??'').slice(0,150),status:String(x?.status??'').slice(0,50)})):[];
    return {system,state,reported_state:row?.state??null,checked_at:row?.checked_at??null,source_checked_at:row?.source_checked_at??null,record_count:Number.isSafeInteger(row?.record_count)&&row.record_count>=0?row.record_count:null,freshness:row?.freshness??'unknown',alerts,connectors,action:state==='ok'?'consulta habitual':'priorizar contraste con fuentes complementarias; no omitir consulta directa'};
  });
  const priority=[...systems].sort((a,b)=>({error:0,unknown:1,partial:2,ok:3}[a.state]-{error:0,unknown:1,partial:2,ok:3}[b.state])).filter(x=>x.state!=='ok').map(x=>GROUPS[x.system]);
  const warnings=systems.filter(x=>x.state!=='ok').map(x=>x.system+': estado '+x.state+'; '+x.action+'. '+x.alerts.map(a=>a.detail).filter(Boolean).join('; '));
  if(!recent)warnings.unshift('Sin control reciente y verificable del Supervisor. Continuar las consultas y no interpretar esta ausencia como caída de los sistemas.');
  return {schema_version:1,source:URL_SUPERVISOR,consulted_at:new Date(now).toISOString(),supervisor_checked_at:Number.isFinite(time)?new Date(time).toISOString():null,state:recent&&systems.every(x=>x.state!=='unknown')?'available':'unverified',systems,search_order:[...new Set([...priority,...ALL_GROUPS])],warnings};
}
export async function supervision(fetcher=fetch,now=Date.now()){
  try{
    const r=await fetcher(URL_SUPERVISOR,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(6000),redirect:'manual'});
    if(!r.ok)throw Error('HTTP '+r.status);
    const raw=await r.text();
    if(raw.length>500000)throw Error('Respuesta demasiado grande');
    const p=JSON.parse(raw);
    if(p?.schema_version!==1||!Array.isArray(p.systems))throw Error('Contrato del Supervisor incompatible');
    return makePlan(p,now);
  }catch(e){const result=makePlan(null,now);result.error=String(e.message??e).slice(0,250);return result;}
}
