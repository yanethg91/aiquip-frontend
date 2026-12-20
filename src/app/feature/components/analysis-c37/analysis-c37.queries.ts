import { gql } from 'apollo-angular';

export const GET_ALL_AnalysisC37 = gql`
  query analysisC37Records($page: PaginateDTO!) {
    analysisC37Records(paginationDto: $page) {
      count
      items {
        id
        year
        month
        brigade
      }
    }
  }
`;

export const CREATE_CreateAnalysisC37 = gql`
  mutation createAnalysisC37($input: CreateAnalysisC37Input!) {
    createAnalysisC37(createAnalysisC37: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateAnalysisC37 = gql`
  mutation updateAnalysisC37($input: UpdateAnalysisC37Input!) {
    updateAnalysisC37(updateAnalysisC37: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteAnalysisC37 = gql`
  mutation deleteAnalysisC37($ids: [String!]!) {
    deleteAnalysisC37(id: $ids)
  }
`;
