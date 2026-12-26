# Definición de iteración — feat/mnt-13-bal-12-acumulados

**Tipo:** feat · **Ámbito:** frontend · **Base de integración:** `feature/oil-consumption-version-2`
**Requisitos cubiertos:** RF-MNT-13, RF-BAL-12, RF-MNT-06/10/12 (parciales)
**Estado:** DEFINIDA — pendiente de programar (esta rama parte sin cambios funcionales)

## Objetivo
UI de acumulados RG semestrales, aviso MTP-10 con RG previas y informe de trabajos mecanizados.

## Alcance técnico
- Frontend: bloque «RG acumuladas» en aviso MTP-10; página `balance-mechanization`
  con grado de mecanización; indicadores semestrales en MTP-6/MTP-12.

## Criterios de aceptación
1. Pantallas renderizan acumulados y grado de mecanización del backend.
2. ≥1 prueba UI nueva en verde.

## Convenciones
- Commits (Conventional Commits, español): `feat: descripción corta en presente`.
- Cambios exclusivamente en esta rama; integración vía Pull Request hacia `feature/oil-consumption-version-2`.
- Prohibido push directo a `feature/oil-consumption-version-2`; la rama se elimina tras el merge.
- Toda prueba de la suite QA (113 ítems) debe permanecer en verde antes del merge.
