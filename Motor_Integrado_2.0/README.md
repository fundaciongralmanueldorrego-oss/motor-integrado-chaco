MOTOR INTEGRADO 2.0 — CENTRO DE INVESTIGACIÓN DOCUMENTAL

INSTALACIÓN
1. Crear una carpeta llamada motor-investigacion-v2 y extraer allí el CONTENIDO de este ZIP. Este ZIP no contiene otra carpeta envolvente.
2. Subir esa carpeta al repositorio motor-integrado-chaco. Verificar que dentro de motor-investigacion-v2 estén directamente public, functions y package.json.
3. Cloudflare Pages: Root directory = motor-investigacion-v2, output = public, build command vacío. Mantener las variables y vinculaciones existentes. Redeploy.
4. Abrir la página, ingresar tema y jurisdicción, pulsar Investigar y reunir documentos. Descargar ZIP completo cuando termine.

FUNCIONAMIENTO
La investigación consulta independientemente los cuatro sistemas y seis clases de fuentes: opinión/relevamientos, sociedad civil, prensa, normativa/gestión, academia/evaluaciones y estadísticas. Busca mediante índices web, RSS, buscadores internos, catálogos bibliográficos y datos abiertos. Conserva fichas originales y referencias sin validar. Intenta descargar documentos públicos y adjuntos PDF/CSV de dominios autorizados. Guarda texto o extractos de HTML; no elabora diagnósticos ni simula una encuesta. Los PDF se empaquetan como archivos originales, no se extrae su texto en el servidor. Las publicaciones periodísticas se conservan como enlaces y extractos breves. El archivo incluye índices JSON/CSV y auditoría por fuente.

LÍMITES
La cobertura depende de los servicios gratuitos y de que sus sitios permitan consultas automatizadas. No se prometen cantidades mínimas. Hay límites de consultas y descarga (42 MiB de contenido recuperado por expediente, más índices). No se atraviesan restricciones de acceso ni se solicita una clave de API paga. La descarga no implica verificación de contenido. Sin conexión se conservan errores y referencias realmente recuperadas, nunca se inventan resultados. Las cuatro plataformas originales no se modifican. El estudio editorial y la biblioteca anteriores se conservan; los nuevos ZIP se descargan directamente, no se almacenan en D1.

PRUEBAS
npm test (Node 22): seis suites superadas. Incluye integración con catálogos originales, datos jurídicos de ensayo, fuentes HTTP simuladas, sinónimos de niñez, clasificación, recuperación de adjuntos, fallos de fuentes, exportación ZIP con archivos binarios. unzip -t: correcto para expediente de ensayo. No se verificaron conexiones externas reales en Cloudflare; el entorno de desarrollo no tiene acceso de red a esos sitios. No se afirma que la cobertura en producción sea suficiente.


COORDINADOR 2.1 — INTEGRACIÓN CON SUPERVISOR
Antes de consultar los catálogos, se lee la API pública de estado del Supervisor. Si el estado es parcial, erróneo o no verificable, se priorizan los grupos complementarios correspondientes; se mantienen todas las consultas directas y los seis grupos externos. El control no certifica la validez documental. El ZIP incorpora 00-SUPERVISOR.json, la auditoría y las limitaciones para El Informante. Si el Supervisor falla o el control tiene más de 75 minutos, la investigación continúa con advertencias. No se requiere token, base adicional ni nueva variable de entorno. No se modifican los cuatro sistemas originales. Desplegar el directorio existente Motor_Integrado_2.0 en Pages.


COORDINADOR 2.2 — COBERTURA Y SEGUNDA RONDA
Evalúa los seis grupos por disponibilidad de referencias, diversidad de dominios y menciones territoriales. Prioriza hasta dos grupos insuficientes y realiza una segunda búsqueda acotada por sinónimos y fuentes específicas, manteniendo el tema original. Los filtros no acreditan suficiencia ni representatividad. Señala posibles inconsistencias numéricas en observaciones SIO con metadatos comparables. El ZIP incluye 00-ENTREGA-INFORMANTE.json con registros, cobertura, intentos, limitaciones y posibles inconsistencias. El expediente sigue siendo generado mediante la interfaz y no se transmite automáticamente. No extrae texto PDF ni certifica contenido. No requiere nueva base ni API paga.
