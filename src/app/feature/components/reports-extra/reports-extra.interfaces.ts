/** Tipos de respuesta de los reportes consumidos por reports-extra (v3). */

/** RF-MNT-16: consumo mensual consolidado por marca-modelo. */
export interface IConsumoMarcaModelo {
  marca: string;
  modelo: string;
  equipos: number;
  dias: number;
  litrosTotal: number;
}

export interface IConsumoMensualEquipo {
  sigla: string;
  marca: string | null;
  modelo: string | null;
  litrosTotal: number;
  dias: number;
  porMes: number[];
}

export interface IConsumoMarcaModeloResumen {
  year: string;
  month: string | null;
  marcasModelos: IConsumoMarcaModelo[];
  equipos: IConsumoMensualEquipo[];
}

/** RF-MNT-05: conversión de horas/km a litros. */
export interface IConversionLitros {
  horas: number | null;
  km: number | null;
  consumoPorHora: number | null;
  consumoPorKm: number | null;
  litrosTeoricos: number;
  reglaAplicada: string | null;
}

/** RF-REP-03: consolidación de demanda de piezas del período. */
export interface IDemandaPieza {
  pieza: string;
  registros: number;
  demandaTotal: number;
  atendida: number;
  pendiente: number;
}

export interface IDemandaPiezasResumen {
  year: string;
  month: string | null;
  demandaTotal: number;
  atendidaTotal: number;
  piezasDistintas: number;
  items: IDemandaPieza[];
}

/** RF-REP-02: gestión de existencia/compra/cierre de la atención MTP-8. */
export interface IMtp8Atencion {
  year: string;
  month: string | null;
  registros: number;
  piezas: number;
  solicitadas: number;
  atendidas: number;
  pendientes: number;
  enGestionCompra: number;
  cerradas: number;
  cumplimientoPct: number | null;
}

/** RF-REP-10/11: tiempos y costos de las órdenes de trabajo. */
export interface IWorkOrderTiemposCostos {
  id: string | null;
  brigade: string | null;
  entityCode: string | null;
  obra: string | null;
  month: string | null;
  year: string | null;
  jornadaEfectiva: number;
  horasNoEfectivas: number;
  horasCausales: number;
  horasInterrupciones: number;
  cumpleJornadaMinima: boolean;
  costoManoObra: number | null;
  costoMateriales: number | null;
  costosIndirectos: number | null;
  costoTotal: number | null;
}

export interface IWorkOrderTiemposCostosResumen {
  year: string;
  month: string | null;
  ordenes: number;
  jornadasCumplidas: number;
  jornadasIncumplidas: number;
  jornadaEfectivaTotal: number;
  horasNoEfectivasTotal: number;
  costoManoObraTotal: number | null;
  costoMaterialesTotal: number | null;
  costosIndirectosTotal: number | null;
  costoTotal: number | null;
  detalle: IWorkOrderTiemposCostos[];
}

/** RF-EXP-28: consolidación de explotación por brigada/UEB/OSDE. */
export interface IConsolidacionExplotacionItem {
  clave: string;
  equipos: number | null;
  produccion: number | null;
  km: number | null;
  ordenes: number | null;
  horasNoEfectivas: number | null;
}

export interface IConsolidacionExplotacion {
  year: string;
  month: string | null;
  nivel: string;
  items: IConsolidacionExplotacionItem[];
  totalProduccion: number | null;
  totalKm: number | null;
  totalOrdenes: number;
}

/** RF-EXP-27: alertas de explotación. */
export interface IAlertaExplotacion {
  tipo: string;
  severidad: string;
  sigla: string | null;
  fecha: string | null;
  mensaje: string;
  detalle: string | null;
  equipoId: string | null;
}

/** RF-EXP-09: acumulado mensual de producción C-33. */
export interface IProduccionC33Acumulada {
  equipo: string | null;
  operacion: string;
  registros: number;
  produccion: number;
  horas: number;
  combustible: number;
}

export interface IProduccionC33AcumuladaResumen {
  year: string;
  month: string | null;
  brigade: string | null;
  informes: number;
  produccionTotal: number;
  horasTotal: number;
  combustibleTotal: number;
  equipos: IProduccionC33Acumulada[];
}

/** RF-EXP-13: producción C-32A compatibilizada por obra. */
export interface IProduccionPorObra {
  obra: string;
  ordenes: number;
  produccion: number | null;
  jornadaEfectiva: number;
  horasNoEfectivas: number;
}

/** RF-EXP-10: permanencia en taller (ingreso/salida). */
export interface IPermanenciaTaller {
  equipo: string;
  categoria: string | null;
  taller: string | null;
  estado: string;
  fechaEntrada: string;
  fechaSalida: string | null;
  dias: number | null;
}

/** RF-INF-13: consolidación jerárquica de reportes. */
export interface INodoConsolidado {
  legalPersonId: string;
  nombre: string | null;
  equipos: number;
  valorAdquisicion: number;
  esAlcanceDirecto: boolean;
}

export interface IConsolidadoJerarquico {
  nodos: INodoConsolidado[];
  totalNodos: number;
  totalEquipos: number;
  totalValorAdquisicion: number;
}

/** RF-EXP-23: cálculo trimestral del formulario 126-241. */
export interface IForm126241TrimestralFila {
  codigo: string | null;
  concepto: string | null;
  um: string | null;
  mes1: number | null;
  mes2: number | null;
  mes3: number | null;
  total: number;
}

export interface IForm126241Trimestral {
  year: string;
  trimestre: number;
  informes: number;
  filas: IForm126241TrimestralFila[];
}

/** RF-EXP-24: acumulada anual del formulario 126-254. */
export interface IForm126254AcumuladaFila {
  numero: string | null;
  indicador: string | null;
  um: string | null;
  registros: number;
  valorAcumulado: number;
}

export interface IForm126254Acumulada {
  year: string;
  indicadores: number;
  informes: number;
  filas: IForm126254AcumuladaFila[];
}

/** RF-INV-19: histórico de cambios de situación/estado técnico del equipo. */
export interface IAuditLog {
  id: string;
  createdAt: string | null;
  action: string | null;
  tableName: string | null;
  recordId: string | null;
  userId: string | null;
  entityCode: string | null;
  oldValues: Record<string, unknown> | null;
  newValues: Record<string, unknown> | null;
}

/** Selectores auxiliares. */
export interface IEquipoLite {
  id: string;
  equipmentCode: string | null;
  equipmentBrand: string | null;
  equipmentModel: string | null;
}

export interface ILegalPersonLite {
  id: string;
  name: string | null;
  initials: string | null;
}
