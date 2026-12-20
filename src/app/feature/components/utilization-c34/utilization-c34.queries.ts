import { gql } from 'apollo-angular';

export const GET_ALL_UtilizationC34 = gql`
  query utilizationC34Records($page: PaginateDTO!) {
    utilizationC34Records(paginationDto: $page) {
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

export const CREATE_CreateUtilizationC34 = gql`
  mutation createUtilizationC34($input: CreateUtilizationC34Input!) {
    createUtilizationC34(createUtilizationC34: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateUtilizationC34 = gql`
  mutation updateUtilizationC34($input: UpdateUtilizationC34Input!) {
    updateUtilizationC34(updateUtilizationC34: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteUtilizationC34 = gql`
  mutation deleteUtilizationC34($ids: [String!]!) {
    deleteUtilizationC34(id: $ids)
  }
`;
