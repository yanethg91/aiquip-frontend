import { gql } from 'apollo-angular';

export const GET_ALL_Mtp6 = gql`
  query mtp6Records($page: PaginateDTO!) {
    mtp6Records(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp6 = gql`
  mutation createMtp6($input: CreateMtp6Input!) {
    createMtp6(input: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp6 = gql`
  mutation updateMtp6($input: UpdateMtp6Input!) {
    updateMtp6(input: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp6 = gql`
  mutation deleteMtp6($ids: [ID!]!) {
    deleteMtp6(id: $ids)
  }
`;

/** RF-MNT-18: estimado de la próxima RG y estado de vencimiento por equipo. */
export const GET_RG_VENCIDAS = gql`
  query rgVencidas($semestre: Int!, $year: String!) {
    rgVencidas(semestre: $semestre, year: $year) {
      sigla
      rgAcumulado
      objetivo
      indiceMeses
      fechaUltimaRG
      fechaEstimadaProximaRG
      vencida
      mensaje
      semestre
      year
    }
  }
`;
