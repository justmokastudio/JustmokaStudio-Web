# Registro de decisiones — PRJ-002

## D-001 — Perfiles de agencia

- **Decisión:** mantener perfiles Markdown reutilizables en `agency/roles/` y configurar equivalentes nativos de Codex en `.codex/agents/`.
- **Motivo:** la documentación oficial indica que los agentes personalizados de proyecto se definen como archivos TOML independientes en `.codex/agents/`.
- **Estado actualizado en T010:** `arquitecto-software` y `qa-ciberseguridad` fueron seleccionados por `agent_type` y ejecutados en paralelo en la CLI local. Los seis restantes conservan validación de sintaxis, sin invocación individual registrada.

## D-002 — Protección de alcance y datos faltantes

- **Decisión:** no rediseñar ni publicar la web durante PRJ-002-T009. Dominio, logotipo oficial y proyectos reales permanecen pendientes.
- **Motivo:** restricciones expresas del Director General y del brief.

## D-003 — Delegación local comprobada

- **Decisión:** conservar la configuración de agentes existente sin activar `multi_agent_v2` ni añadir `.codex/config.toml`.
- **Motivo:** `codex exec --subagents` en la versión instalada aceptó y ejecutó los perfiles 02 y 07 simultáneamente. La primera ejecución con `--ephemeral` falló al crear el subhilo; la ejecución persistida funcionó.

## D-004 — Repositorio Git aislado

- **Decisión:** recomendar un repositorio Git propio en la carpeta del proyecto, sujeto a confirmar remoto e historial esperado; no modificar el repositorio `D:/` ni crear una excepción global de confianza.
- **Motivo:** la carpeta carece de `.git`, Git asciende hasta `D:/.git` de otro propietario y el índice padre no registra archivos de este proyecto.

## D-005 — Logotipo y publicación futura

- **Decisión:** registrar el WebP oficial disponible y la dirección Moka Premium; posponer la integración visual hasta una tarea de diseño autorizada. Preparar una salida pública que excluya documentación y configuración interna antes de desplegar.
- **Motivo:** `assets/img/logo.webp` existe, pero la web aún no lo incorpora; `agency/`, `.codex/` y `AGENTS.md` están bajo la raíz que podría publicarse.
