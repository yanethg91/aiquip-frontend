import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { Apollo } from 'apollo-angular';
import {
  GET_CONSUMO_MARCA_MODELO,
  GET_CONVERSION_LITROS,
  GET_DEMANDA_PIEZAS,
  GET_MTP8_ATENCION,
  GET_WORK_ORDER_TIEMPOS_COSTOS,
  GET_CONSOLIDACION_EXPLOTACION,
  GET_ALERTAS_EXPLOTACION,
  GET_PROD_C33_ACUMULADA,
  GET_PROD_C32A_POR_OBRA,
  GET_PERMANENCIA_TALLER,
  GET_CONSOLIDADO_JERARQUICO,
  GET_FORM126241_TRIMESTRAL,
  GET_FORM126254_ACUMULADA,
  GET_HISTORICO_CAMBIOS,
  GET_EQUIPOS_LITE,
  GET_PERSONAS_LITE,
} from './reports-extra.queries';
import {
  IAuditLog,
  IAlertaExplotacion,
  IConsolidacionExplotacion,
  IConsolidadoJerarquico,
  IConsumoMarcaModeloResumen,
  IConversionLitros,
  IDemandaPiezasResumen,
  IEquipoLite,
  IForm126241Trimestral,
  IForm126254Acumulada,
  ILegalPersonLite,
  IMtp8Atencion,
  IPermanenciaTaller,
  IProduccionC33AcumuladaResumen,
  IProduccionPorObra,
  IWorkOrderTiemposCostosResumen,
} from './reports-extra.interfaces';

/** Servicio de los reportes del cierre v3 (solo lectura). */
@Injectable({ providedIn: 'root' })
export class ReportsExtraService {
  constructor(private apollo: Apollo) {}

  private q<T>(query: any, variables: Record<string, unknown>, field: string): Observable<T> {
    return this.apollo
      .watchQuery<{ [k: string]: T }>({ query, variables })
      .valueChanges.pipe(
        take(1),
        map((data) => (data.data as Record<string, T>)[field]),
      );
  }

  /** RF-MNT-16 */
  consumoPorMarcaModelo(year?: string, month?: string): Observable<IConsumoMarcaModeloResumen> {
    return this.q(GET_CONSUMO_MARCA_MODELO, { year: year || null, month: month || null }, 'consumoPorMarcaModelo');
  }

  /** RF-MNT-05 */
  conversionLitros(horas?: number | null, km?: number | null, consumoPorHora?: number | null, consumoPorKm?: number | null): Observable<IConversionLitros> {
    return this.q(
      GET_CONVERSION_LITROS,
      {
        horas: horas ?? null,
        km: km ?? null,
        consumoPorHora: consumoPorHora ?? null,
        consumoPorKm: consumoPorKm ?? null,
      },
      'conversionLitros',
    );
  }

  /** RF-REP-03 */
  demandaPiezas(year: string, month?: string): Observable<IDemandaPiezasResumen> {
    return this.q(GET_DEMANDA_PIEZAS, { year, month: month || null }, 'demandaPiezas');
  }

  /** RF-REP-02 */
  mtp8Atencion(year: string, month?: string): Observable<IMtp8Atencion> {
    return this.q(GET_MTP8_ATENCION, { year, month: month || null }, 'mtp8Atencion');
  }

  /** RF-REP-10/11 */
  workOrderTiemposCostos(year: string, month?: string): Observable<IWorkOrderTiemposCostosResumen> {
    return this.q(GET_WORK_ORDER_TIEMPOS_COSTOS, { year, month: month || null }, 'workOrderTiemposCostos');
  }

  /** RF-EXP-28 */
  consolidacionExplotacion(year: string, nivel: string, month?: string): Observable<IConsolidacionExplotacion> {
    return this.q(GET_CONSOLIDACION_EXPLOTACION, { year, nivel, month: month || null }, 'consolidacionExplotacion');
  }

  /** RF-EXP-27 */
  alertasExplotacion(year: string, semestre?: number): Observable<IAlertaExplotacion[]> {
    return this.q<IAlertaExplotacion[]>(GET_ALERTAS_EXPLOTACION, { year, semestre: semestre ?? null }, 'alertasExplotacion');
  }

  /** RF-EXP-09 */
  produccionC33Acumulada(year: string, month?: string, brigade?: string): Observable<IProduccionC33AcumuladaResumen> {
    return this.q(
      GET_PROD_C33_ACUMULADA,
      { year, month: month || null, brigade: brigade || null },
      'produccionC33Acumulada',
    );
  }

  /** RF-EXP-13 */
  produccionC32APorObra(year: string, month?: string): Observable<IProduccionPorObra[]> {
    return this.q<IProduccionPorObra[]>(GET_PROD_C32A_POR_OBRA, { year, month: month || null }, 'produccionC32APorObra');
  }

  /** RF-EXP-10 */
  permanenciaTaller(year: string, sigla?: string): Observable<IPermanenciaTaller[]> {
    return this.q<IPermanenciaTaller[]>(GET_PERMANENCIA_TALLER, { year, sigla: sigla || null }, 'permanenciaTaller');
  }

  /** RF-INF-13 */
  consolidadoJerarquico(legalPersonIds: string[], includeChildrens = true): Observable<IConsolidadoJerarquico> {
    return this.q(GET_CONSOLIDADO_JERARQUICO, { legalPersonIds, includeChildrens }, 'consolidadoJerarquico');
  }

  /** RF-EXP-23 */
  form126241Trimestral(year: string, trimestre: number): Observable<IForm126241Trimestral> {
    return this.q(GET_FORM126241_TRIMESTRAL, { year, trimestre }, 'form126241Trimestral');
  }

  /** RF-EXP-24 */
  form126254AcumuladaAnual(year: string): Observable<IForm126254Acumulada> {
    return this.q(GET_FORM126254_ACUMULADA, { year }, 'form126254AcumuladaAnual');
  }

  /** RF-INV-19 */
  historicoCambiosEquipo(equipmentId: string): Observable<IAuditLog[]> {
    return this.q<IAuditLog[]>(GET_HISTORICO_CAMBIOS, { equipmentId }, 'historicoCambiosEquipo');
  }

  equiposLite(take = 200): Observable<IEquipoLite[]> {
    return this.q<{ count: number; items: IEquipoLite[] }>(
      GET_EQUIPOS_LITE,
      { page: { skip: 0, take } },
      'getEquipment',
    ).pipe(map((p) => p.items ?? []));
  }

  personasLite(take = 200): Observable<ILegalPersonLite[]> {
    return this.q<{ count: number; items: ILegalPersonLite[] }>(
      GET_PERSONAS_LITE,
      { page: { skip: 0, take } },
      'findAllExceptNation',
    ).pipe(map((p) => p.items ?? []));
  }
}
