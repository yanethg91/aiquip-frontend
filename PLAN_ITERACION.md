# Plan de iteración consolidado — feat/frontend-6-pantallas

**Tipo:** feat · **Ámbito:** frontend · **Base de integración:** `main`
**Requisitos cubiertos:** RF-INV-07, RF-EXP-12, RF-REP-12, RF-BAL-12, RF-MNT-13, RF-EXP-04/05/08 (tipado de causales)
**Estado:** PROGRAMADA — 6 pantallas para las 6 features con API verificado (backend QA 110/110)

## Objetivo
UI para las seis features que ya operan en el API de main: vinculación GPS de
inventario, kilometraje diario, estadística SIE-C de talleres, informe de
trabajos mecanizados, acumulado RG en avisos MTP-10 y tipado de causales e
interrupciones del registro diario C-32A con FHE por equipo.

## Pantallas y rutas
| # | Requisito | Ruta | Módulo |
|---|-----------|------|--------|
| 1 | RF-INV-07 GPS | `inv-gps-link` | `components/inv-gps-link` (rama feat/inv-07-gps-inventario) |
| 2 | RF-EXP-12 km | `exp/km-record` | `components/km-record` (rama feat/exp-12-km-recorridos) |
| 3 | RF-REP-12 SIE-C | `reports/sie-c-workshops` | `components/sie-c-workshops` (rama feat/rep-12-siec-talleres) |
| 4 | RF-BAL-12 mecanización | `bal/mechanization` | `components/balance-mechanization` (rama feat/mnt-13-bal-12-acumulados) |
| 5 | RF-MNT-13 RG acumulado | diálogo en `mtp10` | `components/mtp10/list/rg-context.dialog` (rama feat/mnt-13-bal-12-acumulados) |
| 6 | RF-EXP-04/05/08 causales | diálogo en `work-order-c32a` | `components/work-order-c32a` (esta integración) |

## Alcance de la integración
- Fusión de las 4 ramas feat frontend con unión de conflictos (menú,
  base-routing, PLAN_ITERACION.md) e inclusión de las entradas de menú perdidas.
- Sexta pantalla: en el formulario del registro diario C-32A se añaden los
  tiempos por causal (RG, MTO, TRAS, ORG, OTROS) y las interrupciones con claves
  oficiales (ROT, LL, FT, FO, ESP.T, OC); el listado muestra la desagregación y
  el FHE por equipo (`fheEquipos`) para el mes.

## Criterios de aceptación
1. Las 6 pantallas compilan y navegan desde el menú.
2. Queries GraphQL validadas contra el schema de main del backend.
3. Build de producción de Angular en verde.
