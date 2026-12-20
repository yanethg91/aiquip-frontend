import { gql } from 'apollo-angular';

export const GET_ALL_AnalysisC38_1 = gql`
  query analysisC38_1Records($page: PaginateDTO!) {
    analysisC38_1Records(paginationDto: $page) {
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

export const CREATE_CreateAnalysisC38_1 = gql`
  mutation createAnalysisC38_1($input: CreateAnalysisC38_1Input!) {
    createAnalysisC38_1(createAnalysisC38_1: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateAnalysisC38_1 = gql`
  mutation updateAnalysisC38_1($input: UpdateAnalysisC38_1Input!) {
    updateAnalysisC38_1(updateAnalysisC38_1: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteAnalysisC38_1 = gql`
  mutation deleteAnalysisC38_1($ids: [String!]!) {
    deleteAnalysisC38_1(id: $ids)
  }
`;
