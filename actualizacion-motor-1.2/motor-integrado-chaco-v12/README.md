# Actualización 1.1

Para el repositorio ya desplegado, seguir README-ACTUALIZACION.txt. No cambiar configuración ni secretos. Las instrucciones inferiores describen la instalación original.

# Gran Chaco Consultora — Motor Integrado de Políticas Públicas 1.0

Versión instalable para prueba de aceptación en Cloudflare Pages. No requiere API de IA, npm install ni servicios pagos mientras se respeten las cuotas gratuitas. No modificar los repositorios OPGC, MOP, SIO o BEPP.

## Instalación (GitHub + Cloudflare Pages)
1. Crear repositorio `motor-integrado-chaco`. Descomprimir el ZIP y subir su **contenido**, de forma que `public/index.html` y `functions/_middleware.js` queden en la raíz del repositorio (no dentro de otra carpeta).
2. En Cloudflare: Workers & Pages > Create > Pages > Connect to Git; seleccionar el repositorio. Project name `motor-integrado-chaco`, production branch `main`, framework None, build command vacío, build output directory `public`, root directory vacío.
3. En Variables and Secrets del proyecto (Production), agregar como Secret `MOTOR_PASSWORD`, con una contraseña propia larga, aleatoria, ASCII, al menos 16 caracteres. No guardar la contraseña en GitHub ni compartirla por chat. Si se configura después del primer deploy, desplegar de nuevo. Sin secreto, el sitio responde 503 intencionadamente.
4. Entrar en la dirección asignada por Cloudflare. Usuario `admin`, contraseña la configurada. Acceso HTTP Basic sobre HTTPS; el navegador puede conservar la sesión hasta cerrarlo. No usar contraseñas reutilizadas. No es un sistema multiusuario.
5. Para activar la biblioteca persistente, crear una base D1 nueva `motor-integrado-db` en Cloudflare, añadirla al proyecto Pages como binding de tipo D1 con variable `MOTOR_DB` en Production y redeploy. La tabla se crea al consultar la biblioteca. No se modifica ninguna base de las otras herramientas. Sin D1 funcionan consultas y exportaciones, pero no se guardan investigaciones. Las copias JSON de los ZIP están disponibles como alternativa explícita, no como actualización en vivo.

## Operación
- Investigación dirigida: tema y jurisdicción. Modo en vivo por defecto; llama a los cuatro sistemas, sin guardar automáticamente resultados. Si una fuente falla, se muestra su error y se continúa con las restantes.
- Exploración: compara cobertura y señales descriptivas desfavorables de series compatibles, no gravedad. OPGC se consulta después, en investigación dirigida. Evaluación: organiza evidencia sobre una política, no estima impacto causal.
- Exportaciones: Word real (.docx), impresión/guardar PDF, JSON y CSV. Los documentos contienen hallazgos, tendencias, alternativas, matriz de evidencias, referencias y limitaciones. Los gráficos del estudio editorial se construyen con datos SIO en vivo y se exportan como PNG y SVG.
- Biblioteca: guardar expediente privado, abrir, enviar a revisión, aprobar, archivar o marcar candidato a publicación. No se envía material al portal automáticamente. Para publicar, exportar y revisar profesionalmente. No se admiten varios usuarios ni publicación directa en esta versión.
- Auditoría: comprobar conexión y estado de extracción comunicado por cada fuente. La conectividad de OPGC comprueba su endpoint health; no equivale a certificar vigencia de normas.

## Pruebas
`npm test` con Node 22. Las pruebas locales utilizan catálogos originales de los ZIP, SQLite y respuestas HTTP de ensayo; el registro jurídico sintético se usa exclusivamente en tests. El documento PRUEBAS.txt registra los resultados. También se verificaron las exportaciones en Chromium con código inyectado y respuestas simuladas. No se pudo validar directamente Cloudflare ni los cuatro dominios desde el entorno de desarrollo. Una vez publicado, comprobar acceso protegido y ejecutar una consulta en vivo. Si todos los conectores están caídos, no interpretar el resultado vacío como ausencia de problemas.

## Límites importantes
La pertinencia, geografía y clasificación se calculan con vocabulario y reglas iniciales. OPGC recupera hasta cuatro consultas de hasta 100 documentos cada una; marca resultados parciales, no certifica competencia ni vigencia. Se excluyen candidatos no validados. No se calcula causalidad, significancia estadística, factibilidad jurídica definitiva ni presupuesto local. La exploración no mide gravedad ni constituye un ranking de necesidades. El generador Word produce texto estructurado; los gráficos se exportan por separado. Mapas, boletines automáticos, infografías compuestas, publicación directa al portal y SIC completo no están implementados. La protección del acceso y D1 están probados localmente, no en Cloudflare. No usar informes como dictámenes definitivos sin revisión profesional. Antes de almacenar datos sensibles, validar seguridad, retención y copias de respaldo en producción. El sitio está diseñado para un administrador interno, no para un servicio público multiusuario.

## Actualización 1.2
Para un sitio existente consultar README-ACTUALIZACION.txt. El registro de fuentes externas incorpora búsqueda web institucional limitada y servicios académicos; no equivale a investigación exhaustiva ni lectura de PDF.
