import { gql } from 'apollo-angular';

export const GET_ALL_WorkOrderC32A = gql`
  query workOrderC32ARecords($page: PaginateDTO!) {
    workOrderC32ARecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        year
        month
        brigade
        data
        causalesTiempos {
          causal
          horas
        }
        interrupciones {
          clave
          horas
          descripcion
        }
      }
    }
  }
`;

/** RF-EXP-08: FHE del mes y acumulado del año por equipo (calculado en el backend). */
export const GET_FHE_EQUIPOS = gql`
  query fheEquipos($year: String!, $month: String) {
    fheEquipos(year: $year, month: $month) {
      equipo
      year
      month
      ftrMes
      fhbMes
      fheMes
      ftrAcumulado
      fhbAcumulado
      fheAcumulado
    }
  }
`;

export const CREATE_CreateWorkOrderC32A = gql`
  mutation createWorkOrderC32A($input: CreateWorkOrderC32AInput!) {
    createWorkOrderC32A(input: $input) {
        id
        entityCode
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateWorkOrderC32A = gql`
  mutation updateWorkOrderC32A($input: UpdateWorkOrderC32AInput!) {
    updateWorkOrderC32A(input: $input) {
        id
        entityCode
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteWorkOrderC32A = gql`
  mutation deleteWorkOrderC32A($ids: [String!]!) {
    deleteWorkOrderC32A(id: $ids)
  }
`;
