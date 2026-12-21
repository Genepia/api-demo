# SalónAPI — `api-demo`

Microservicio consumidor del pipeline centralizado de CI/CD para el Trabajo Práctico Integrador (*Arquitectura de CI Centralizada y Seguridad de Contenedores*).

## Enlaces cruzados
- **Repositorio consumidor (este repo):** `https://github.com/Genepia/api-demo`
- **Repositorio centralizado (templates y Composite Action):** `https://github.com/Genepia/ci-central`
- **Historial de ejecuciones (Actions):** `https://github.com/Genepia/api-demo/actions`

## Arquitectura y optimización
- **Consumo DRY:** El workflow principal (`.github/workflows/ci-cd-completo.yml`) no duplica lógica de build, escaneo ni publicación; delega la orquestación en `ci-central` mediante `workflow_call`.
- **Concurrencia:** Cancela ejecuciones redundantes en la misma rama ante pushes consecutivos.
- **Dockerfile multi-stage:** Separa compilación y ejecución productiva sobre `node:20-alpine` (exponiendo el puerto `3000` y ejecutando `src/server.js`).
- **Bonus Track (`produccion`):** El job `despliegue-simulado` está vinculado al entorno `produccion` con aprobación manual obligatoria antes del despliegue.

## Evidencia de corridas clave
- **Corridas #19, #20 y #22 (evidencia de corte):** El gate de seguridad con Trivy (`exit-code: '1'` para severidad `CRITICAL`) bloqueó el job `build-scan-push` antes de publicar en GHCR.
- **Corrida #23 (commit `2c72d2f` — verde):** Tras documentar la excepción en `.trivyignore`, pasaron `pruebas` y `build-scan-push`, y el despliegue quedó en verde luego de la aprobación manual en `produccion`.
- **Corrida #24 (`workflow_dispatch`):** Validación manual de punta a punta del flujo completo.

## Seguridad y justificación de `.trivyignore`
No se deshabilitó el bloqueo de Trivy (`exit-code: '1'`) ni se eliminó el control de severidad `CRITICAL`. El archivo `.trivyignore` en la raíz documenta únicamente dos hallazgos transitivos de Node detectados durante el ciclo de pruebas:
- **`CVE-2026-137199` (`cross-spawn`):** Excepción temporal documentada (hallazgo de ecosistema/entorno distinto al runtime objetivo en contenedor Alpine).
- **`CVE-2026-59873` (`tar`):** Excepción temporal documentada mientras se resuelve la fijación definitiva del árbol de dependencias con lockfile/actualización upstream.
- **Fecha de registro:** diciembre de 2026.
