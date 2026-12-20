import { gql } from 'apollo-angular';

export const GET_ALL_AnalysisC35 = gql`
  query analysisC35Records($page: PaginateDTO!) {
    analysisC35Records(paginationDto: $page) {
      count
      items {
        id
        year
        month
        brigade
        chargeableTimeByWork
        chargeableTimeByEquipment
        tariffApplied
        verticalBalancing
        horizontalBalancing
      }
    }
  }
`;

export const CREATE_CreateAnalysisC35 = gql`
  mutation createAnalysisC35($input: CreateAnalysisC35Input!) {
    createAnalysisC35(createAnalysisC35: $input) {
        id
        year
        month
        brigade
        chargeableTimeByWork
        chargeableTimeByEquipment
        tariffApplied
        verticalBalancing
        horizontalBalancing
      }
  }
`;

export const UPDATE_UpdateAnalysisC35 = gql`
  mutation updateAnalysisC35($input: UpdateAnalysisC35Input!) {
    updateAnalysisC35(updateAnalysisC35: $input) {
        id
        year
        month
        brigade
        chargeableTimeByWork
        chargeableTimeByEquipment
        tariffApplied
        verticalBalancing
        horizontalBalancing
      }
  }
`;

export const REMOVE_DeleteAnalysisC35 = gql`
  mutation deleteAnalysisC35($ids: [String!]!) {
    deleteAnalysisC35(id: $ids)
  }
`;
