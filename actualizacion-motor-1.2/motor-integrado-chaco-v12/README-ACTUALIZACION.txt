MOTOR INTEGRADO 1.2.0 — actualización de investigación externa

Carpeta que debe subirse al repositorio existente: motor-integrado-chaco-v12.
Cloudflare Pages: cambiar únicamente Root directory a motor-integrado-chaco-v12.
Mantener Build output directory = public; Framework None; Build command vacío.
Conservar MOTOR_PASSWORD y, si existe, MOTOR_DB. No tocar OPGC, MOP, SIO ni BEPP.
En GitHub la ruta de comprobación debe ser motor-integrado-chaco-v12/public/index.html.
Una vez desplegado, la cabecera debe indicar VERSIÓN 1.2. No usar un informe guardado para comprobar la versión.

Cambios: registro de fuentes externas, consultas temáticas, recuperación limitada de páginas HTML y resúmenes académicos, clasificación de fragmentos en dimensiones, exclusión de tratados tributarios no pertinentes en consultas locales, referencias no leídas separadas, informes y propuestas condicionadas con trazabilidad.

Limitaciones: las búsquedas de sitios, páginas y servicios académicos pueden estar bloqueadas o devolver resultados insuficientes; no se descargan ni extraen PDF completos; no se valida automáticamente vigencia normativa, metodología, representatividad o impacto; los fragmentos no constituyen una lectura exhaustiva. Los criterios de recuperación son reglas y vocabularios, no IA. No se garantiza cobertura universal ni análisis comercial definitivo. OpenAlex tiene cuotas gratuitas y puede rechazar solicitudes sin clave. Ningún servicio de IA de pago requerido.

Pruebas: npm test (Node 22). Se ejecutaron cinco suites locales, incluidas simulaciones HTTP para impuestos, diversidad y caída de fuentes. El entorno no pudo resolver dominios externos; no se comprobó el funcionamiento en Cloudflare ni los conectores nuevos en vivo. El sitio debe probarse en producción antes de usar informes profesionalmente.
