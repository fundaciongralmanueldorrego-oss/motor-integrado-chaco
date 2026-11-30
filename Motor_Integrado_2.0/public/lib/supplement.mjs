import {norm,plan,relevance,geography} from "./core.mjs";
export const officialCatalogue = {
  "reviewed": "2026-11-29",
  "items": [
    {
      "id": "vial-nueva-2026",
      "title": "Pavimentación integral en Nueva Resistencia",
      "territory": "Resistencia",
      "scope": "local",
      "period": "2026-09-05",
      "source": "Gobierno del Chaco",
      "url": "https://www.chaco.gov.ar/noticia-nueva-resistencia-avanza-con-pavimento-y-obras-que-transforman-el-perfil-urbano-del-barrio-2026-09-05-19-40",
      "summary": "El Gobierno provincial informó una intervención prevista de 30 cuadras con pavimento, desagües, alumbrado y señalización. La cifra corresponde al alcance anunciado, no al total terminado de la ciudad.",
      "kind": "Intervención anunciada",
      "value": 30,
      "unit": "cuadras previstas",
      "topics": [
        "pavimentación"
      ]
    },
    {
      "id": "vial-upcp-2025",
      "title": "Pavimento urbano en barrio UPCP",
      "territory": "Resistencia",
      "scope": "local",
      "period": "2025-04-29",
      "source": "Gobierno del Chaco",
      "url": "https://chaco.gov.ar/noticia-resistencia-el-gobernador-zdero-inauguro-cuadras-de-pavimento-urbano-en-el-barrio-upcp-2025-04-29-08-22",
      "summary": "La provincia comunicó la inauguración de 30 cuadras de pavimento con drenaje pluvial y alumbrado en UPCP. Es una ejecución informada por el gobierno, no una evaluación independiente.",
      "kind": "Ejecución informada",
      "value": 30,
      "unit": "cuadras inauguradas",
      "topics": [
        "pavimento"
      ]
    },
    {
      "id": "vial-san-miguel-2024",
      "title": "Pavimento en barrio San Miguel",
      "territory": "Resistencia",
      "scope": "local",
      "period": "2024-08-26",
      "source": "Municipalidad de Resistencia",
      "url": "https://resistencia.gob.ar/la-municipalidad-acompano-la-alegria-de-los-vecinos-en-la-inauguracion-del-pavimento-en-el-barrio-san-miguel",
      "summary": "El municipio comunicó la inauguración conjunta con la provincia de 15 cuadras pavimentadas. No acredita cobertura total ni déficit restante.",
      "kind": "Ejecución informada",
      "value": 15,
      "unit": "cuadras inauguradas",
      "topics": [
        "pavimento"
      ]
    },
    {
      "id": "vial-norte-2026",
      "title": "Obras de pavimento en la zona norte",
      "territory": "Resistencia",
      "scope": "local",
      "period": "2026-05-12",
      "source": "Gobierno del Chaco",
      "url": "https://www.chaco.gov.ar/noticia-avanzan-las-nuevas-obras-de-pavimento-en-la-zona-norte-de-resistencia-2026-05-12-10-41",
      "summary": "Se informó que los proyectos incorporan drenaje y adecuación hidráulica. La comunicación describe obras en curso, sin inventario vial municipal.",
      "kind": "Ejecución informada",
      "topics": [
        "pavimento"
      ]
    },
    {
      "id": "disc-cud-2025",
      "title": "Certificados Únicos de Discapacidad vigentes",
      "territory": "Chaco",
      "scope": "provincial",
      "period": "2025",
      "source": "IPRODICH",
      "url": "https://iprodich.chaco.gob.ar/estadisticas",
      "summary": "El organismo publica más de 48.611 certificados vigentes en 2025. Es un registro administrativo provincial y no una estimación de prevalencia municipal.",
      "kind": "Estadística administrativa",
      "value": 48611,
      "qualifier": "más de",
      "unit": "certificados",
      "topics": [
        "discapacidad",
        "CUD"
      ]
    },
    {
      "id": "disc-reg-2025",
      "title": "Personas registradas en IPRODICH",
      "territory": "Chaco",
      "scope": "provincial",
      "period": "2025",
      "source": "IPRODICH",
      "url": "https://iprodich.chaco.gob.ar/estadisticas",
      "summary": "El organismo publica más de 65.689 personas registradas en 2025. No equivale a prevalencia de discapacidad ni debe sumarse con los CUD vigentes.",
      "kind": "Estadística administrativa",
      "value": 65689,
      "qualifier": "más de",
      "unit": "personas registradas",
      "topics": [
        "discapacidad"
      ]
    },
    {
      "id": "disc-hab-2025",
      "title": "Solicitudes de soluciones habitacionales",
      "territory": "Chaco",
      "scope": "provincial",
      "period": "2025",
      "source": "IPRODICH",
      "url": "https://iprodich.chaco.gob.ar/estadisticas",
      "summary": "El organismo informa más de 1.080 solicitudes de soluciones habitacionales recibidas durante 2025. No indica demanda insatisfecha ni distribución municipal.",
      "kind": "Estadística administrativa",
      "value": 1080,
      "qualifier": "más de",
      "unit": "solicitudes",
      "topics": [
        "discapacidad"
      ]
    },
    {
      "id": "disc-empleo-2025",
      "title": "Entrenamiento laboral de personas con discapacidad",
      "territory": "Resistencia",
      "scope": "local",
      "period": "2025-09-05",
      "source": "IPRODICH",
      "url": "https://iprodich.chaco.gob.ar/noticia-tres-personas-con-discapacidad-se-sumaran-a-la-empresa-andres-parra-y-cia-2025-09-05-10-13",
      "summary": "IPRODICH anunció el entrenamiento de tres personas en una empresa de Resistencia entre septiembre y diciembre de 2025. No se dispone de resultados de permanencia laboral.",
      "kind": "Intervención anunciada",
      "value": 3,
      "unit": "participantes previstos",
      "topics": [
        "discapacidad",
        "empleo con apoyo"
      ]
    },
    {
      "id": "disc-barrial-2024",
      "title": "Asesoramiento territorial a personas con discapacidad",
      "territory": "Resistencia",
      "scope": "local",
      "period": "2024-03-21",
      "source": "Municipalidad de Resistencia",
      "url": "https://resistencia.gob.ar/en-villa-don-andres-la-municipalidad-de-resistencia-brinda-asesoramiento-a-personas-con-discapacidad-y-sus-familias",
      "summary": "El municipio informó jornadas de asesoramiento sobre trámites y beneficios en Villa Don Andrés, y mencionó dificultades de conocimiento de los procedimientos. No constituye encuesta representativa.",
      "kind": "Intervención informada",
      "topics": [
        "discapacidad"
      ]
    },
    {
      "id": "disc-hogar-2026",
      "title": "Viviendas adaptadas en Chacra 214",
      "territory": "Resistencia",
      "scope": "local",
      "period": "2026-08-18",
      "source": "IPRODICH",
      "url": "https://iprodich.chaco.gob.ar/noticia-mas-chaquenos-con-discapacidad-que-ya-tienen-las-llaves-de-su-nuevo-hogar-en-la-chacra-214-de-resistencia-2026-08-26-07-52",
      "summary": "IPRODICH informó que tres de las 13 viviendas de la entrega fueron adaptadas para personas con discapacidad y sus familias. No representa la totalidad de la oferta habitacional.",
      "kind": "Ejecución informada",
      "value": 3,
      "unit": "viviendas adaptadas",
      "topics": [
        "discapacidad"
      ]
    }
  ]
};
officialCatalogue.items.push(
{id:'disc-ley-26378',title:'Ley 26.378 — Convención sobre los Derechos de las Personas con Discapacidad',territory:'Argentina',period:'2008',source:'Normativa nacional',url:'https://www.argentina.gob.ar/normativa/nacional/ley-26378-141317/texto',summary:'Aprueba la Convención y su Protocolo Facultativo. Constituye un marco de derechos; verificar competencias concretas y texto aplicable.',kind:'Normativa',topics:['discapacidad']},
{id:'disc-ley-24901',title:'Ley 24.901 — Prestaciones básicas de discapacidad',territory:'Argentina',period:'1997',source:'Normativa nacional',url:'https://www.argentina.gob.ar/normativa/nacional/ley-24901-47677/actualizacion',summary:'Establece un sistema de prestaciones básicas de atención integral. Revisar el texto actualizado y los sujetos obligados antes de definir responsabilidades municipales.',kind:'Normativa',topics:['discapacidad']},
{id:'vial-sameep-2023',title:'Coordinación de obras viales con SAMEEP',territory:'Resistencia',period:'2023-12-25',source:'Municipalidad de Resistencia',url:'https://resistencia.gob.ar/municipio-y-sameep-unificaron-criterios-para-ejecutar-obras-publicas-en-resistencia',summary:'El municipio informó un acuerdo de coordinación con SAMEEP para obras viales y drenaje. Es un antecedente de articulación, no una certificación jurídica.',kind:'Antecedente institucional',topics:['pavimentación']});
const cap=s=>String(s||'').trim();
export function documented(query,target){const p=plan(query);return officialCatalogue.items.filter(x=>relevance(x,p).kind==='directa temática').map(x=>({...x,scope:x.kind==='Normativa'?'nacional; aplicabilidad por verificar':geography({...x,tool:'EXT'},target),reviewed:officialCatalogue.reviewed})).filter(x=>['local','provincial','ámbito relacionado','nacional; aplicabilidad por verificar'].includes(x.scope));}
const policies={road:[
 {title:'Inventario y priorización de la red vial',description:'Relevar segmentos de calle, superficie, estado, drenaje, acceso a escuelas y centros de salud; priorizar con criterios públicos antes de programar obras.',indicator:'Kilómetros inventariados / kilómetros de red; tramos prioritarios atendidos.',needs:'Catastro vial, estado de calzada, tránsito y presupuesto municipal.'},
 {title:'Pavimentación coordinada con drenaje',description:'Evaluar tramos que conecten barrios con la red existente y resolver redes y escurrimiento antes de ejecutar la calzada. Comparar etapas y costos de mantenimiento.',indicator:'Cuadras terminadas y verificadas; días de intransitabilidad por lluvia antes y después.',needs:'Proyecto hidráulico, costos unitarios, factibilidad de servicios y autorización presupuestaria.'}
],disability:[
 {title:'Atención territorial y orientación accesible',description:'Evaluar ampliar el asesoramiento en centros comunitarios con protocolos de derivación y seguimiento de trámites y prestaciones.',indicator:'Solicitudes resueltas; tiempo mediano de resolución; cobertura territorial.',needs:'Demanda por barrio, dotación, accesibilidad y acuerdos con organismos competentes.'},
 {title:'Empleo con apoyo',description:'Evaluar convenios de formación e inserción con empleadores, ajustes razonables y seguimiento posterior. Distinguir participación inicial de empleo sostenido.',indicator:'Personas que completan el programa; inserciones laborales sostenidas a 6 y 12 meses.',needs:'Demanda de empleo, perfil de participantes, recursos de acompañamiento y condiciones laborales.'},
 {title:'Accesibilidad y vivienda adaptada',description:'Evaluar un diagnóstico de barreras físicas y necesidades de adaptación de viviendas, con criterios de prioridad y coordinación provincial.',indicator:'Barreras relevadas y corregidas; solicitudes de adaptación resueltas.',needs:'Relevamiento municipal, titularidad, criterios de elegibilidad y presupuesto.'}
]};
export function supplementReport(r,external={references:[],checks:[]}){const p=plan(r.query),records=[...documented(r.query,r.target),...(external.records||[])].filter((a,i,all)=>all.findIndex(b=>a.url===b.url&&a.title===b.title)===i),local=records.filter(x=>x.scope==='local'),prov=records.filter(x=>x.scope==='provincial');const links=external.references||[];const baseLocal=r.evidence.filter(x=>x.scope==='local'&&x.relevance.kind==='directa temática');const officialLocal=local.filter(x=>!x.dimensions).length;const directStat=baseLocal.filter(x=>x.tool==='SIO').length;const directOpinion=baseLocal.filter(x=>x.tool==='MOP').length;
 const quality=directStat&&directOpinion?'diagnóstico parcial con indicadores y opinión local':local.length||baseLocal.length?'diagnóstico documental parcial; magnitud municipal no establecida':'evidencia local insuficiente; no procede emitir un diagnóstico';
 const proposals=(policies[p.focus]||[]).map((x,i)=>({...x,index:i})).filter((x)=>p.focus==='road'?local.length||r.alternatives.length:p.focus==='disability'?x.index===0?local.some(x=>x.id==='disc-barrial-2024'):x.index===1?local.some(x=>x.id==='disc-empleo-2025'):local.some(x=>x.id==='disc-hogar-2026'):false).map((x,i)=>({...x,evidence:p.focus==='road'?[...local.filter(d=>(x.index===0?['vial-upcp-2025','vial-san-miguel-2024']:['vial-nueva-2026','vial-norte-2026','vial-sameep-2023']).includes(d.id)).map(d=>d.id),...r.alternatives.map(a=>a.evidence[0])]:[local.find(d=>d.id===['disc-barrial-2024','disc-empleo-2025','disc-hogar-2026'][x.index])?.id].filter(Boolean),status:'Propuesta técnica condicionada; no eficacia ni viabilidad local demostradas.'}));
 if(!p.focus)for(const a of r.alternatives.slice(0,5))proposals.push({title:'Evaluar adaptación: '+a.case,description:a.conditions||'Revisar condiciones del caso original.',indicator:'Definir indicadores de ejecución y resultados adecuados al programa; no se dispone de una línea de base local.',needs:'Confirmar necesidad territorial, competencias, costos y capacidad de implementación.',evidence:a.evidence,status:'Alternativa comparativa condicionada; no eficacia local demostrada.'});
 // Generic policy-analysis scaffold: local evidence supports a question, not a conclusion.
 const dimensionLabels={problem:'Problemas documentados',demand:'Demandas y recomendaciones atribuidas',action:'Medidas y programas informados',result:'Resultados o evaluaciones mencionados',law:'Normas mencionadas',data:'Datos y mediciones mencionados'};
 const dimensions=Object.entries(dimensionLabels).map(([key,label])=>({key,label,records:records.filter(x=>x.dimensions?.includes(key)).map(x=>x.id)}));
 const opportunities=records.filter(x=>x.dimensions?.some(d=>['problem','demand','action'].includes(d))&&['local','provincial','nacional; cobertura por verificar'].includes(x.scope));
 if(!p.focus)for(const a of opportunities.slice(0,4)){const demand=a.dimensions.includes('demand'),action=a.dimensions.includes('action');proposals.push({title:(action?'Examinar continuidad o adaptación de la medida':demand?'Evaluar la demanda documentada':'Investigar y abordar la barrera documentada')+': '+a.title,description:'Punto de partida: '+a.summary+' Contrastar el contenido completo con la normativa, las necesidades del territorio y los resultados disponibles. La formulación de una medida concreta queda condicionada a esa verificación.',indicator:'Definir una línea de base, cobertura, ejecución y resultado antes de adoptar la intervención.',needs:'Identificar población o servicio afectado, competencia, recursos, alternativas y evaluación independiente.',evidence:[a.id],status:'Línea de investigación e intervención potencial, no política validada.'});}
 // No utilizar metadatos descubiertos como hechos ni hacer pasar la revisión de catálogo por consulta en vivo.
 return {...r,methodVersion:'1.2.0',supplement:{reviewed:officialCatalogue.reviewed,records,localCount:local.length,provincialCount:prov.length,dimensions,externalCount:(external.records||[]).length,requests:external.requests||0,references:links,checks:external.checks||[],proposals,quality,directStat,directOpinion}};}
