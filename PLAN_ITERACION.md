# Definición de iteración — feat/exp-12-km-recorridos

**Tipo:** feat · **Ámbito:** frontend · **Base de integración:** `feature/oil-consumption-version-2`
**Requisitos cubiertos:** RF-EXP-12
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Captura de km diarios y acumulados en los formularios de explotación (espejo backend).

## Alcance técnico
- Frontend: campos km en el formulario C-32A y columna en listados de explotación;
  validaciones reactivas (≥0, acumulado de solo lectura).

## Criterios de aceptación
1. km diarios capturados y acumulado visible por equipo/mes.
2. ≥1 prueba UI nueva en verde.

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `feature/oil-consumption-version-2`.
- Prohibido push directo a `feature/oil-consumption-version-2`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
