import { gql } from 'apollo-angular';

/** ===== RF-MNT-16: consumo mensual por marca-modelo ===== */
export const GET_CONSUMO_MARCA_MODELO = gql`
  query consumoPorMarcaModelo($year: String, $month: String) {
    consumoPorMarcaModelo(year: $year, month: $month) {
      year
      month
      marcasModelos {
        marca
        modelo
        equipos
        dias
        litrosTotal
      }
      equipos {
        sigla
        marca
        modelo
        litrosTotal
        dias
        porMes
      }
    }
  }
`;

/** ===== RF-MNT-05: conversión horas/km -> litros ===== */
export const GET_CONVERSION_LITROS = gql`
  query conversionLitros(
    $consumoPorHora: Float
    $consumoPorKm: Float
    $horas: Float
    $km: Float
  ) {
    conversionLitros(
      consumoPorHora: $consumoPorHora
      consumoPorKm: $consumoPorKm
      horas: $horas
      km: $km
    ) {
      litrosTeoricos
      reglaAplicada
    }
  }
`;

/** ===== RF-REP-03: demanda de piezas ===== */
export const GET_DEMANDA_PIEZAS = gql`
  query demandaPiezas($year: String!, $month: String) {
    demandaPiezas(year: $year, month: $month) {
      year
      month
      demandaTotal
      atendidaTotal
      piezasDistintas
      items {
        pieza
        registros
        demandaTotal
        atendida
        pendiente
      }
    }
  }
`;

/** ===== RF-REP-02: atención MTP-8 ===== */
export const GET_MTP8_ATENCION = gql`
  query mtp8Atencion($year: String!, $month: String) {
    mtp8Atencion(year: $year, month: $month) {
      year
      month
      registros
      piezas
      solicitadas
      atendidas
      pendientes
      enGestionCompra
      cerradas
      cumplimientoPct
    }
  }
`;

/** ===== RF-REP-10/11: tiempos y costos de OT ===== */
export const GET_WORK_ORDER_TIEMPOS_COSTOS = gql`
  query workOrderTiemposCostos($year: String!, $month: String) {
    workOrderTiemposCostos(year: $year, month: $month) {
      year
      month
      ordenes
      jornadasCumplidas
      jornadasIncumplidas
      jornadaEfectivaTotal
      horasNoEfectivasTotal
      costoManoObraTotal
      costoMaterialesTotal
      costosIndirectosTotal
      costoTotal
      detalle {
        id
        brigade
        entityCode
        obra
        month
        year
        jornadaEfectiva
        horasNoEfectivas
        horasCausales
        horasInterrupciones
        cumpleJornadaMinima
        costoManoObra
        costoMateriales
        costosIndirectos
        costoTotal
      }
    }
  }
`;

/** ===== RF-EXP-28: consolidación de explotación ===== */
export const GET_CONSOLIDACION_EXPLOTACION = gql`
  query consolidacionExplotacion($year: String!, $nivel: String!, $month: String) {
    consolidacionExplotacion(year: $year, nivel: $nivel, month: $month) {
      year
      month
      nivel
      items {
        clave
        equipos
        produccion
        km
        ordenes
        horasNoEfectivas
      }
      totalProduccion
      totalKm
      totalOrdenes
    }
  }
`;

/** ===== RF-EXP-27: alertas de explotación ===== */
export const GET_ALERTAS_EXPLOTACION = gql`
  query alertasExplotacion($year: String!, $semestre: Float) {
    alertasExplotacion(year: $year, semestre: $semestre) {
      tipo
      severidad
      sigla
      fecha
      mensaje
      detalle
    }
  }
`;

/** ===== RF-EXP-09: producción C-33 acumulada ===== */
export const GET_PROD_C33_ACUMULADA = gql`
  query produccionC33Acumulada($year: String!, $month: String, $brigade: String) {
    produccionC33Acumulada(year: $year, month: $month, brigade: $brigade) {
      year
      month
      brigade
      informes
      produccionTotal
      horasTotal
      combustibleTotal
      equipos {
        equipo
        operacion
        registros
        produccion
        horas
        combustible
      }
    }
  }
`;

/** ===== RF-EXP-13: producción C-32A por obra ===== */
export const GET_PROD_C32A_POR_OBRA = gql`
  query produccionC32APorObra($year: String!, $month: String) {
    produccionC32APorObra(year: $year, month: $month) {
      obra
      ordenes
      produccion
      jornadaEfectiva
      horasNoEfectivas
    }
  }
`;

/** ===== RF-EXP-10: permanencia en taller ===== */
export const GET_PERMANENCIA_TALLER = gql`
  query permanenciaTaller($year: String!, $sigla: String) {
    permanenciaTaller(year: $year, sigla: $sigla) {
      equipo
      categoria
      taller
      estado
      fechaEntrada
      fechaSalida
      dias
    }
  }
`;

/** ===== RF-INF-13: consolidado jerárquico ===== */
export const GET_CONSOLIDADO_JERARQUICO = gql`
  query consolidadoJerarquico($legalPersonIds: [String!]!, $includeChildrens: Boolean) {
    consolidadoJerarquico(legalPersonIds: $legalPersonIds, includeChildrens: $includeChildrens) {
      nodos {
        legalPersonId
        nombre
        equipos
        valorAdquisicion
        esAlcanceDirecto
      }
      totalNodos
      totalEquipos
      totalValorAdquisicion
    }
  }
`;

/** ===== RF-EXP-23: formulario 126-241 trimestral ===== */
export const GET_FORM126241_TRIMESTRAL = gql`
  query form126241Trimestral($year: String!, $trimestre: Int!) {
    form126241Trimestral(year: $year, trimestre: $trimestre) {
      year
      trimestre
      informes
      filas {
        codigo
        concepto
        um
        mes1
        mes2
        mes3
        total
      }
    }
  }
`;

/** ===== RF-EXP-24: formulario 126-254 acumulada anual ===== */
export const GET_FORM126254_ACUMULADA = gql`
  query form126254AcumuladaAnual($year: String!) {
    form126254AcumuladaAnual(year: $year) {
      year
      indicadores
      informes
      filas {
        numero
        indicador
        um
        registros
        valorAcumulado
      }
    }
  }
`;

/** ===== RF-INV-19: histórico de cambios de situación/estado técnico ===== */
export const GET_HISTORICO_CAMBIOS = gql`
  query historicoCambiosEquipo($equipmentId: String!) {
    historicoCambiosEquipo(equipmentId: $equipmentId) {
      id
      createdAt
      action
      tableName
      recordId
      userId
      entityCode
      oldValues
      newValues
    }
  }
`;

/** ===== selectores auxiliares ===== */
export const GET_EQUIPOS_LITE = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        id
        equipmentCode
        equipmentBrand
        equipmentModel
      }
    }
  }
`;

export const GET_PERSONAS_LITE = gql`
  query findAllExceptNation($page: PaginateDTO!) {
    findAllExceptNation(paginationDto: $page) {
      count
      items {
        id
        name
        initials
      }
    }
  }
`;
