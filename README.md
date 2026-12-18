# SalónAPI (api-demo)

Este repositorio contiene el prototipo de **SalónAPI**, una API ficticia pensada para gestionar la disponibilidad, turnos y reservas de salones de eventos. Lo armé como proyecto práctico para la entrega final del curso en **UTN.BA**, con el objetivo de implementar y probar un pipeline CI/CD completo de punta a punta en GitHub Actions.

El foco principal del trabajo está en la automatización: testing, armado de imagen Docker, escaneo de seguridad, generación de SBOM, firma criptográfica y actualización automática de manifiestos bajo un enfoque GitOps.

## Qué hace el pipeline

Cada vez que se hace push a `main` se dispara el workflow (`.github/workflows/ci-cd-completo.yml`) dividido en tres etapas:

1. **testeo**  
   Corre las pruebas unitarias y E2E en matriz con Node.js `20.x` y `22.x`.

2. **ci-build-scan**  
   - Construye la imagen Docker y levanta un contenedor temporal para ejecutar el Smoke Test sobre `GET /health`.
   - Escanea la imagen con **Trivy** (configurado con `exit-code: '0'` para reportar sin bloquear la corrida).
   - Genera el inventario de componentes (**SBOM** en formato `spdx-json`) y lo sube como artefacto (`sbom-api-demo`).
   - Publica la imagen en GitHub Container Registry (`ghcr.io/genepia/api-demo`).
   - Firma la imagen con **Cosign** usando el digest generado en el build (normalizando el nombre del paquete a minúsculas para que el parser OCI no tire error).

3. **cd-gitops-update**  
   Espera la aprobación manual en el environment protegido **`produccion`**. Una vez aprobado, actualiza automáticamente el `tag` en `charts/api-demo/values.yaml` con el bot de GitHub Actions (`github-actions[bot]`) y pushea el cambio con `[skip ci]` para evitar un bucle infinito.

## Estructura del repo

- `src/` — Código base de la API.
- `tests/` — Pruebas unitarias, E2E y smoke test (`tests/smoke/smoke.test.js`).
- `charts/api-demo/values.yaml` — Archivo de valores que se actualiza automáticamente con cada deploy.
- `.github/workflows/ci-cd-completo.yml` — Definición completa del pipeline CI/CD.
- `Dockerfile` / `.dockerignore` / `package.json` — Configuración de empaquetado y dependencias.

## Evidencia de la corrida en verde

- **Corrida validada (#5 - Success):** [Ver ejecución en GitHub Actions](https://github.com/Genepia/api-demo/actions)
- **Commit del bot en GitOps:** `chore(gitops): update image tag to sha-a0c2a8c [skip ci]`
- **Imagen publicada:** `ghcr.io/genepia/api-demo` (disponible en la sección *Packages* del repositorio)
