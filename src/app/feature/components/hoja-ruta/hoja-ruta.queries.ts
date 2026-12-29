import { gql } from 'apollo-angular';

export const GET_ALL_HojaRuta = gql`
  query hojaRutaRecords($page: PaginateDTO!) {
    hojaRutaRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        year
        month
        brigade
        vehiculo {
          numero
          tipo
          marca
          capacidad
          chapa
        }
        filas {
          descripcion
          distTiro
          viajes
          produccion
          tiempoEstacionado
          tiempoMovimiento
          tiempoLimpieza
          kmRecorridos
          hrasProd
        }
      }
    }
  }
`;

/** RF-EXP-11: cuadros I-IV recalculados por el backend (solo lectura). */
export const GET_HOJA_RUTA_RESUMEN = gql`
  query hojaRutaResumen($year: String!, $month: String, $entityCode: String) {
    hojaRutaResumen(year: $year, month: $month, entityCode: $entityCode) {
      year
      month
      entityCode
      hojas
      filas
      cuadroI {
        viajesTotal
        produccionTotal
        produccionPorCapacidad
        filas
      }
      cuadroII {
        horasProduccion
        tiempoEstacionado
        tiempoMovimiento
        tiempoLimpieza
        tiempoTotal
      }
      cuadroIII {
        kmRecorridos
        distTiroPromedio
        kmPorHoraProductiva
      }
      cuadroIV {
        toneladasKm
        kmPorViaje
        tonPorViaje
        usoJornada
      }
    }
  }
`;

export const CREATE_CreateHojaRuta = gql`
  mutation createHojaRuta($input: CreateHojaRutaInput!) {
    createHojaRuta(input: $input) {
      id
      year
      month
    }
  }
`;

export const UPDATE_UpdateHojaRuta = gql`
  mutation updateHojaRuta($input: UpdateHojaRutaInput!) {
    updateHojaRuta(input: $input) {
      id
      year
      month
    }
  }
`;

export const REMOVE_DeleteHojaRuta = gql`
  mutation deleteHojaRuta($ids: [ID!]!) {
    deleteHojaRuta(id: $ids)
  }
`;
