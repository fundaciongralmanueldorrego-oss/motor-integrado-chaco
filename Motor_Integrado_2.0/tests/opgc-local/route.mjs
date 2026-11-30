const base='id,source_id,title,type,number,jurisdiction,province_id,municipality,issuer,date,publication_date,validity,summary,categories,url,license,updated_at';
const stop=new Set('de del la el las los en sobre para y por un una normativa legislacion leyes chaco provincia'.split(' '));
// Controlled vocabulary: related results are not equivalent to legal evidence.
const concepts=[
 [['obra civil','obras civiles','obra publica','obras publicas','infraestructura','ingenieria civil','construccion civil'],['obra publica','obra civil','infraestructura vial','infraestructura urbana','infraestructura','construccion','pavimentacion','licitacion publica','saneamiento','ingenieria civil','puente','ruta provincial','red cloacal']],
 [['pobreza','indigencia','vulnerabilidad social'],['pobreza','indigencia','vulnerabilidad social','canasta basica','ingreso familiar','necesidad basica insatisfecha']],
 [['desocupacion','desempleo','empleo','trabajo informal'],['empleo','desempleo','desocupacion','mercado laboral','informalidad laboral','trabajo registrado','formacion laboral']],
 [['inseguridad','seguridad ciudadana','seguridad publica','delito'],['seguridad publica','seguridad ciudadana','prevencion delito','violencia','policia','criminalidad']],
 [['discapacidad','accesibilidad','inclusion discapacidad'],['discapacidad','accesibilidad','ajuste razonable','certificado unico discapacidad','inclusion educativa','prestacion discapacidad']],
 [['educacion','educacion secundaria','escuela','escuelas'],['educacion','escolaridad','escuela','establecimiento educativo','sistema educativo','trayectoria escolar']],
 [['vivienda','deficit habitacional','habitacional'],['vivienda','habitacional','urbanizacion','lote social','regularizacion dominial']],
 [['salud publica','salud','hospital','hospitales'],['salud','hospital','atencion primaria','centro salud','sistema sanitario']],
 [['agua potable','saneamiento','cloacas'],['agua potable','saneamiento','red cloacal','desague','abastecimiento agua']],
 [['ambiente','medio ambiente','cambio climatico'],['ambiente','ambiental','cambio climatico','biodiversidad','residuo','impacto ambiental']],
 [['presupuesto','gasto publico','finanzas publicas'],['presupuesto','gasto publico','ejecucion presupuestaria','credito presupuestario','recurso fiscal']],
 [['transporte publico','movilidad urbana','transporte'],['transporte','movilidad urbana','servicio colectivo','transito','movilidad sustentable']],
 [['violencia de genero','violencia familiar'],['violencia genero','violencia familiar','violencia mujer','proteccion victima']],
 [['niñez','infancia','adolescencia'],['niñez','infancia','adolescencia','derecho niño','proteccion integral']],
 [['turismo','turistico','turistica'],['turismo','turistico','prestador turistico','patrimonio cultural','desarrollo turistico']],
 [['inundacion','inundaciones','emergencia hidrica'],['inundacion','emergencia hidrica','riesgo hidrico','defensa costera','drenaje pluvial']]
];
const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const tokens=s=>normalize(s).match(/[\p{L}\p{N}]+/gu)||[];
const fts=words=>words.map(x=>'"'+x+'"*').join(' AND ');
function searchPlan(q,exact=false){
 let raw=tokens(q),filtered=raw.filter(t=>!stop.has(t));let terms=(filtered.length?filtered:raw).slice(0,12);
 if(!terms.length)return null;
 let direct=fts(terms),related=[];let text=' '+raw.join(' ')+' ';
 if(!exact){
  // Only expand recognized phrases. Preserve additional query constraints.
  let matches=concepts.flatMap(([aliases,alternatives])=>aliases.map(a=>({words:tokens(a),alternatives}))).filter(a=>text.includes(' '+a.words.join(' ')+' ')).sort((a,b)=>b.words.length-a.words.length);
  // One best matching concept, avoiding unrelated cross-topic OR matches.
  if(matches.length){let m=matches[0];let rest=terms.filter(t=>!m.words.includes(t));
   related=m.alternatives.map(a=>fts([...new Set([...tokens(a).filter(t=>!stop.has(t)),...rest])])).filter(Boolean);
  }else if(terms.length>1){related=terms.filter(t=>t.length>=4).map(t=>fts([t]));}
 }
 related=[...new Set(related)].filter(x=>x!==direct).slice(0,20);
 return {direct,match:[direct,...related].map(x=>'('+x+')').join(' OR '),expanded:related.length>0,mode:exact?'exact':related.length?'expanded':'direct'};
}
function reply(body,status=200){return Response.json(body,{status,headers:{'Cache-Control':status===200?'public, max-age=60':'no-store','X-Content-Type-Options':'nosniff'}})}
export async function onRequestGet({request,env,params}){
 const db=env.DB;if(!db)return reply({error:'Base documental sin configurar (binding DB).'},503);
 const url=new URL(request.url), p=url.searchParams, route=(params.route||[]).join('/');
 try{
  if(route==='health')return reply({ok:true,version:'1',module:'OPGC',database:!!(await db.prepare('SELECT 1 AS ok').first())});
  if(route==='source-status'){
   const {results}=await db.prepare('SELECT source_id,finished_at,records,status FROM (SELECT source_id,finished_at,records,status,ROW_NUMBER() OVER (PARTITION BY source_id ORDER BY finished_at DESC,id DESC) AS rn FROM import_runs) WHERE rn=1 ORDER BY source_id').all();
   return reply({sources:results});
  }
  if(route==='stats'){
   const [count,groups,last]=await Promise.all([db.prepare('SELECT count(*) AS total FROM documents').first(),db.prepare('SELECT source_id,count(*) AS total FROM documents GROUP BY source_id').all(),db.prepare('SELECT source_id,finished_at,records,status FROM import_runs ORDER BY finished_at DESC LIMIT 1').first()]);
   return reply({total:count.total,sources:groups.results,last_import:last||null});
  }
  if(route.startsWith('documents/')){const id=route.slice(10);const row=await db.prepare(`SELECT ${base} FROM documents WHERE id=?`).bind(id).first();return row?reply(row):reply({error:'Documento no encontrado'},404)}
  if(route!=='documents')return reply({error:'Ruta no encontrada'},404);
  const limit=Math.min(100,Math.max(1,parseInt(p.get('limit'))||20));const offset=Math.min(50000,Math.max(0,parseInt(p.get('offset'))||0));
  const q=(p.get('q')||'').trim().slice(0,250),plan=searchPlan(q,p.get('mode')==='exact');
  const binds=[],where=[];let join='',order='d.date DESC,d.id ASC',matchField="'unfiltered' AS match_type",selectBinds=[];
  if(plan){join=' JOIN docs_fts ON docs_fts.rowid=d.rowid';where.push('docs_fts MATCH ?');binds.push(plan.match);
   matchField=plan.expanded?"CASE WHEN d.rowid IN (SELECT rowid FROM docs_fts WHERE docs_fts MATCH ?) THEN 'direct' ELSE 'related' END AS match_type":"'direct' AS match_type";
   if(plan.expanded)selectBinds.push(plan.direct);
   order="match_type ASC,bm25(docs_fts,5,3,1,2,1),d.date DESC,d.id ASC";
  }
  for(const [param,col] of Object.entries({source:'source_id',type:'type',jurisdiction:'jurisdiction',province_id:'province_id',municipality:'municipality',issuer:'issuer',validity:'validity'})){const v=p.get(param);if(v){where.push('d.'+col+'=?');binds.push(v.slice(0,150))}}
  if(p.get('category')){where.push("(','||d.categories||',') LIKE ? ESCAPE '\\'");binds.push('%,'+p.get('category').replace(/[\\%_]/g,'\\$&')+',%')}
  for(const [param,op,col] of [['from','>=','date'],['to','<=','date'],['updated_since','>=','updated_at']]){let v=p.get(param);if(v){where.push('d.'+col+op+'?');binds.push(v.slice(0,35))}}
  if(p.get('sort')==='updated'||p.has('updated_since'))order='d.updated_at ASC,d.id ASC';if(p.get('sort')==='date')order='d.date DESC,d.id ASC';
  const columns=base.split(',').map(x=>'d.'+x).join(',');const sql=`SELECT ${columns},${matchField} FROM documents d${join}${where.length?' WHERE '+where.join(' AND '):''} ORDER BY ${order} LIMIT ? OFFSET ?`;
  const {results}=await db.prepare(sql).bind(...selectBinds,...binds,limit+1,offset).all();const more=results.length>limit;const items=results.slice(0,limit);
  if(p.get('format')==='csv'){
   const esc=v=>'"'+String(v??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"';const fields=[...base.split(','),'match_type'];return new Response(fields.join(',')+'\r\n'+items.map(x=>fields.map(k=>esc(x[k])).join(',')).join('\r\n'),{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="opgc.csv"'}});
  }
  return reply({schema_version:1,items,limit,offset,next_offset:more?offset+limit:null,search:{query:q,mode:plan?.mode||'unfiltered',expanded:plan?.expanded||false,method:'fts5_controlled_vocabulary'},coverage:'Metadatos y resúmenes; texto íntegro en fuente original cuando disponible.'});
 }catch(e){console.error('OPGC',e.message);return reply({error:'Consulta temporalmente no disponible. Verificar configuración y cuotas.'},503)}
}
