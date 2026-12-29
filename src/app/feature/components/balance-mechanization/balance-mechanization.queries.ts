import { gql } from 'apollo-angular';

export const GET_ALL_BalanceMechanization = gql`
  query balanceMechanizationRecords($page: PaginateDTO!) {
    balanceMechanizationRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        year
        activities {
          actividad
          utMecanizada
          utManual
          utTotal
          gradoMecanizacion
          valorMecanizado
        }
        notes
      }
    }
  }
`;

/** RF-BAL-12: resumen por año/UEB con grado de mecanización recalculado. */
export const GET_MECHANIZATION_SUMMARY = gql`
  query mechanizationSummary($year: String!, $entityCode: String) {
    mechanizationSummary(year: $year, entityCode: $entityCode) {
      entityCode
      year
      totalActividades
      totalUTMecanizada
      totalUTManual
      totalUT
      gradoMecanizacion
      gradoMecanizacionPct
      valorMecanizadoTotal
    }
  }
`;

/** RF-BAL-12: consolidación anual por UEB (balance / tablero). */
export const GET_MECHANIZATION_CONSOLIDATED = gql`
  query mechanizationConsolidated($year: String!) {
    mechanizationConsolidated(year: $year) {
      year
      uebs {
        entityCode
        totalActividades
        totalUTMecanizada
        totalUTManual
        totalUT
        gradoMecanizacionPct
        valorMecanizadoTotal
      }
      total {
        entityCode
        totalActividades
        totalUTMecanizada
        totalUTManual
        totalUT
        gradoMecanizacionPct
        valorMecanizadoTotal
      }
    }
  }
`;

export const CREATE_CreateBalanceMechanization = gql`
  mutation createBalanceMechanization(
    $input: CreateBalanceMechanizationInput!
  ) {
    createBalanceMechanization(input: $input) {
      id
      entityCode
      year
    }
  }
`;

export const UPDATE_UpdateBalanceMechanization = gql`
  mutation updateBalanceMechanization(
    $input: UpdateBalanceMechanizationInput!
  ) {
    updateBalanceMechanization(input: $input) {
      id
      entityCode
      year
    }
  }
`;

export const REMOVE_DeleteBalanceMechanization = gql`
  mutation deleteBalanceMechanization($ids: [String!]!) {
    deleteBalanceMechanization(id: $ids)
  }
`;
