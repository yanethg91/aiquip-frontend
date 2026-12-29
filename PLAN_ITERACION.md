# Definición de iteración — feat/rep-12-siec-talleres

**Tipo:** feat · **Ámbito:** frontend · **Base de integración:** `feature/oil-consumption-version-2`
**Requisitos cubiertos:** RF-REP-12 (P1)
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
Pantalla de estadística de talleres B/BC/C para SIE-C con exportación (espejo backend).

## Alcance técnico
- Frontend: página `feature/components/sie-c-workshops` con cuadros por semestre,
  filtros año/UEB y botón de exportación Excel/PDF.

## Criterios de aceptación
1. Cuadros SIE-C renderizados con datos del backend.
2. Exportación funcional y ≥1 prueba UI nueva en verde.

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `feature/oil-consumption-version-2`.
- Prohibido push directo a `feature/oil-consumption-version-2`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
