import { gql } from 'apollo-angular';

export const GET_ALL_BalanceModel1 = gql`
  query balanceModel1Records($page: PaginateDTO!) {
    balanceModel1Records(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_BalanceModel1 = gql`
  mutation createBalanceModel1($input: CreateBalanceModel1Input!) {
    createBalanceModel1(createBalanceModel1: $input) {
      id
    }
  }
`;
export const UPDATE_BalanceModel1 = gql`
  mutation updateBalanceModel1($input: UpdateBalanceModel1Input!) {
    updateBalanceModel1(updateBalanceModel1: $input) {
      id
    }
  }
`;
export const REMOVE_BalanceModel1 = gql`
  mutation deleteBalanceModel1($ids: [ID!]!) {
    deleteBalanceModel1(id: $ids)
  }
`;
