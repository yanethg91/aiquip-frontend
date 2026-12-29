import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { Apollo } from 'apollo-angular';
import { GET_BALANCE_INDICATORS } from './balance-indicators.queries';

/** RF-BAL-09: fila de edades del parque (C19-C22: rangos de edad). */
export interface IBalanceEdadRango {
  readonly rango: string;
  readonly cantidad: number;
}

/** RF-BAL-07: fila del parque por marca/modelo (C8-C23) del Modelo 1. */
export interface IBalanceModel1Row {
  readonly marcaModelo?: string | null;
  readonly inventarioTotal?: number | null;
  readonly activo?: number | null;
  readonly paralizado?: number | null;
  readonly bajas?: number | null;
  readonly mbBase?: number | null;
  readonly aRepararPlan?: number | null;
  readonly ampliacion?: number | null;
  readonly reposicion?: number | null;
  readonly necesarioPlan?: number | null;
  readonly sobrantes?: number | null;
  readonly valorInventarioBase?: number | null;
  readonly valorInventarioPlan?: number | null;
}

/** RF-BAL-07: totales del Modelo 1 (parque por marca/modelo + edades). */
export interface IBalanceModel1Totals {
  readonly year: string;
  readonly entidad?: string | null;
  readonly avisos: string[];
  readonly edadesEquipo: IBalanceEdadRango[];
  readonly edadesMotor: IBalanceEdadRango[];
  readonly filas: IBalanceModel1Row[];
  readonly total: IBalanceModel1Row;
}

/** RF-BAL-04/05/06: fila nº X del Modelo 2 (base / plan / diferencia / relación). */
export interface IBalanceModel2Fila {
  readonly numero: number;
  readonly indicador: string;
  readonly um?: string | null;
  readonly base?: number | null;
  readonly plan?: number | null;
  readonly diferencia?: number | null;
  readonly relacionPct?: number | null;
  readonly formula?: string | null;
}

/** RF-BAL-04: proyección del Modelo 2 (filas 1-33 + disponibilidad técnica). */
export interface IBalanceModel2Projection {
  readonly year: string;
  readonly entidad?: string | null;
  readonly avisos: string[];
  readonly filas: IBalanceModel2Fila[];
  readonly totalMaquinasBasicas?: number | null;
  readonly maquinasBasicasCalculadas?: number | null;
  readonly disponibilidadTecnicaPct?: number | null;
  readonly gradoMecanizacionPct?: number | null;
  readonly valorMecanizado?: number | null;
}

/** RF-BAL-14: validación cruzada V1-V4 entre el Modelo 1 y el Modelo 2. */
export interface IBalanceCrossValidation {
  readonly codigo: string;
  readonly descripcion: string;
  readonly modelo1?: number | null;
  readonly modelo2?: number | null;
  readonly ok: boolean;
  readonly detalle?: string | null;
}

/** RF-BAL-14: resultado de las validaciones cruzadas del balance. */
export interface IBalanceValidationsResult {
  readonly year: string;
  readonly entidad?: string | null;
  readonly allOk: boolean;
  readonly validaciones: IBalanceCrossValidation[];
}

/** RF-BAL-12: resumen de mecanización por UEB (filas 32-33 del Modelo 2). */
export interface IMechanizationUebSummary {
  readonly entityCode?: string;
  readonly year: string;
  readonly totalActividades: number;
  readonly totalUTMecanizada: number;
  readonly totalUTManual: number;
  readonly totalUT: number;
  readonly gradoMecanizacionPct?: number | null;
  readonly valorMecanizadoTotal?: number | null;
}

/** RF-BAL-12: consolidación de mecanización por UEB + total. */
export interface IMechanizationConsolidated {
  readonly year: string;
  readonly uebs: IMechanizationUebSummary[];
  readonly total: IMechanizationUebSummary;
}

/** Respuesta completa del tablero de indicadores del balance. */
export interface IBalanceIndicators {
  readonly balanceModel1Totals: IBalanceModel1Totals;
  readonly balanceModel2Projection: IBalanceModel2Projection;
  readonly balanceCrossValidations: IBalanceValidationsResult;
  readonly mechanizationConsolidated: IMechanizationConsolidated;
}

/**
 * RF-BAL-04/07/08/09/10/14: servicio del tablero de indicadores del balance.
 * Consume una única query GraphQL que agrega los cuatro bloques: totales del
 * Modelo 1, proyección del Modelo 2, validaciones cruzadas V1-V4 y
 * consolidación de mecanización por UEB.
 */
@Injectable()
export class BalanceIndicatorsService {
  constructor(private apollo: Apollo) {}

  indicators(year: string): Observable<IBalanceIndicators> {
    return this.apollo
      .watchQuery<IBalanceIndicators>({
        query: GET_BALANCE_INDICATORS,
        variables: { year },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data),
      );
  }
}
