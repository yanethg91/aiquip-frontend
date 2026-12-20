import { gql } from 'apollo-angular';

export const GET_ALL_BalanceValidation = gql`
  query balanceValidations($page: PaginateDTO!) {
    balanceValidations(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;

export const CREATE_BalanceValidation = gql`
  mutation createBalanceValidation($input: CreateBalanceValidationInput!) {
    createBalanceValidation(createBalanceValidation: $input) {
      id
    }
  }
`;

export const UPDATE_BalanceValidation = gql`
  mutation updateBalanceValidation($input: UpdateBalanceValidationInput!) {
    updateBalanceValidation(updateBalanceValidation: $input) {
      id
    }
  }
`;

export const REMOVE_BalanceValidation = gql`
  mutation deleteBalanceValidation($ids: [ID!]!) {
    deleteBalanceValidation(id: $ids)
  }
`;
