# Definición de iteración — feat/inv-07-gps-inventario

**Tipo:** feat · **Ámbito:** frontend · **Base de integración:** `feature/oil-consumption-version-2`
**Requisitos cubiertos:** RF-INV-07 (P2)
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
UI de número de GPS y vinculación con el equipo (espejo de la iteración backend).

## Alcance técnico
- Frontend: página `feature/components/inv-gps-link` (lista + formulario Material) y campo
  GPS en el formulario de equipo (`inventary-equipment`).
- Queries Apollo en `shared/querys/` siguiendo el patrón de interfaces `create-form-*.ts`.

## Criterios de aceptación
1. Página operativa con CRUD de vinculación GPS contra la iteración backend.
2. Ruta y menú registradas; guard de sesión activo.
3. ≥1 prueba UI (Playwright) nueva en verde.

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `feature/oil-consumption-version-2`.
- Prohibido push directo a `feature/oil-consumption-version-2`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
