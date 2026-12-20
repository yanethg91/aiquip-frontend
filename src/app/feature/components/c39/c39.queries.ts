import { gql } from 'apollo-angular';

export const GET_ALL_BalanceC39 = gql`
  query balanceC3901($page: PaginateDTO!) {
    balanceC3901(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const REMOVE_BalanceC39 = gql`
  mutation deleteBalanceC39($ids: [ID!]!) {
    deleteBalanceC39(id: $ids)
  }
`;
export const CREATE_BalanceC39 = gql`
  mutation createBalanceC39($input: CreateBalanceC39Input!) {
    createBalanceC39(createBalanceC39: $input) {
      id
    }
  }
`;
export const UPDATE_BalanceC39 = gql`
  mutation updateBalanceC39($input: UpdateBalanceC39Input!) {
    updateBalanceC39(updateBalanceC39: $input) {
      id
    }
  }
`;
