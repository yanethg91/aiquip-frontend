import { gql } from 'apollo-angular';

export const GET_ALL_BalanceModel2 = gql`
  query balanceModel2Records($page: PaginateDTO!) {
    balanceModel2Records(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_BalanceModel2 = gql`
  mutation createBalanceModel2($input: CreateBalanceModel2Input!) {
    createBalanceModel2(createBalanceModel2: $input) {
      id
    }
  }
`;
export const UPDATE_BalanceModel2 = gql`
  mutation updateBalanceModel2($input: UpdateBalanceModel2Input!) {
    updateBalanceModel2(updateBalanceModel2: $input) {
      id
    }
  }
`;
export const REMOVE_BalanceModel2 = gql`
  mutation deleteBalanceModel2($ids: [ID!]!) {
    deleteBalanceModel2(id: $ids)
  }
`;
