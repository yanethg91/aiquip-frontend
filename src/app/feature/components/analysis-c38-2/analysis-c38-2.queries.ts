import { gql } from 'apollo-angular';

export const GET_ALL_AnalysisC38_2 = gql`
  query analysisC38_2Records($page: PaginateDTO!) {
    analysisC38_2Records(paginationDto: $page) {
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

export const CREATE_CreateAnalysisC38_2 = gql`
  mutation createAnalysisC38_2($input: CreateAnalysisC38_2Input!) {
    createAnalysisC38_2(createAnalysisC38_2: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateAnalysisC38_2 = gql`
  mutation updateAnalysisC38_2($input: UpdateAnalysisC38_2Input!) {
    updateAnalysisC38_2(updateAnalysisC38_2: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteAnalysisC38_2 = gql`
  mutation deleteAnalysisC38_2($ids: [String!]!) {
    deleteAnalysisC38_2(id: $ids)
  }
`;
