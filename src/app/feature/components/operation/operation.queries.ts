import { gql } from 'apollo-angular';

export const GET_ALL_Operation = gql`
  query getOperations($page: PaginateDTO!) {
    getOperations(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Operation = gql`
  mutation createOperation($input: CreateOperationInput!) {
    createOperation(createOperation: $input) {
      id
    }
  }
`;
export const UPDATE_Operation = gql`
  mutation updateOperation($input: UpdateOperationInput!) {
    updateOperation(updateOperation: $input) {
      id
    }
  }
`;
export const REMOVE_Operation = gql`
  mutation deleteOperation($ids: [ID!]!) {
    deleteOperation(id: $ids)
  }
`;
