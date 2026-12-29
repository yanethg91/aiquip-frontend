import { gql } from 'apollo-angular';

export const GET_ALL_KmRecord = gql`
  query kmRecordRecords($page: PaginateDTO!) {
    kmRecordRecords(paginationDto: $page) {
      count
      items {
        id
        equipmentId
        date
        year
        month
        kmDia
        tripCount
        capacityTons
        notes
      }
    }
  }
`;

/** RF-EXP-12: acumulado mensual recalculable por equipo (solo lectura). */
export const GET_KM_ACUMULADO = gql`
  query kmAcumuladoMes($equipmentId: String!, $year: String!, $month: String!) {
    kmAcumuladoMes(equipmentId: $equipmentId, year: $year, month: $month) {
      equipmentId
      year
      month
      kmAcumuladoMes
      diasRegistrados
    }
  }
`;

export const CREATE_CreateKmRecord = gql`
  mutation createKmRecord($input: CreateKmRecordInput!) {
    createKmRecord(input: $input) {
      id
      equipmentId
      date
      kmDia
    }
  }
`;

export const UPDATE_UpdateKmRecord = gql`
  mutation updateKmRecord($input: UpdateKmRecordInput!) {
    updateKmRecord(input: $input) {
      id
      equipmentId
      date
      kmDia
    }
  }
`;

export const REMOVE_DeleteKmRecord = gql`
  mutation deleteKmRecord($ids: [String!]!) {
    deleteKmRecord(id: $ids)
  }
`;
