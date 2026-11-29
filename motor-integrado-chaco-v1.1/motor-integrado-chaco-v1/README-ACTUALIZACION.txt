MOTOR INTEGRADO 1.1 — actualización del proyecto existente

1. Descomprimir el ZIP. Subir la carpeta motor-integrado-chaco-v1 al repositorio existente, conservando exactamente ese nombre y las rutas. GitHub debe reemplazar los archivos con el mismo nombre. Commit en main.
2. Cloudflare conserva Root directory = motor-integrado-chaco-v1 y Output = public. No crear proyecto, base D1, contraseña ni variables nuevas. El commit dispara el despliegue si está conectado a Git.
3. Cuando termine el despliegue, ingresar a la dirección existente. Comprobar que el encabezado muestra VERSIÓN 1.1. Consultar Pavimentación de calles y Discapacidad, jurisdicción Resistencia, modo en vivo.

CAMBIOS
- Filtros específicos para pavimentación y discapacidad; exclusión de obras de otra ciudad reconocida; eliminación de cruces espurios con agua/cloacas.
- 13 registros complementarios revisados en fuentes oficiales el 29/11/2026. Son un catálogo inicial, no un recolector continuo ni una búsqueda en vivo de esos artículos. Sus enlaces y fechas se conservan. Datos provinciales no se atribuyen al municipio. Las intervenciones informadas no se consideran impacto demostrado.
- Búsqueda adicional mediante índices oficiales, CKAN Datos Argentina y Crossref. Solo descubre referencias para validar; no utiliza metadatos como resultados de investigaciones. Cada conexión informa su estado. No requiere API paga. Los conectores externos no pudieron probarse en Cloudflare ni desde la red de ejecución local; se probaron respuestas simuladas y errores.
- Propuestas preliminares con condiciones, indicadores y antecedentes identificables para las dos temáticas; en otros temas usa experiencias comparativas documentadas cuando existen. No inventa estadísticas, presupuesto, competencia ni impacto. La amplitud analítica sigue limitada por cobertura, reglas y revisión profesional.
- Informe reestructurado con resumen ejecutivo, diagnóstico, marco jurídico, experiencias, propuestas, matriz de fundamentación y referencias numeradas. Los identificadores técnicos se mantienen en JSON y no en la redacción principal. Word editable y PDF por impresión se conservan. No se modifica autenticación, almacenamiento ni las cuatro fuentes.

PRUEBAS
npm test (Node 22). Cuatro suites, incluido test-quality.mjs. Pruebas locales con los tres catálogos originales, API jurídica de ensayo, fuentes externas simuladas y errores. Se generan DOCX de muestra con datos reales de los ZIP y el catálogo complementario revisado; OPGC remoto no está incluido en las muestras. No certifica funcionamiento ni cobertura en producción. No considerar los informes diagnósticos completos cuando faltan indicadores locales y opinión pública.
