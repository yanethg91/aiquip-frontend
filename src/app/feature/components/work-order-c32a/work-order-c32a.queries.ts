import { gql } from 'apollo-angular';

export const GET_ALL_WorkOrderC32A = gql`
  query workOrderC32ARecords($page: PaginateDTO!) {
    workOrderC32ARecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        year
        month
        brigade
      }
    }
  }
`;

export const CREATE_CreateWorkOrderC32A = gql`
  mutation createWorkOrderC32A($input: CreateWorkOrderC32AInput!) {
    createWorkOrderC32A(createWorkOrderC32A: $input) {
        id
        entityCode
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateWorkOrderC32A = gql`
  mutation updateWorkOrderC32A($input: UpdateWorkOrderC32AInput!) {
    updateWorkOrderC32A(updateWorkOrderC32A: $input) {
        id
        entityCode
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteWorkOrderC32A = gql`
  mutation deleteWorkOrderC32A($ids: [String!]!) {
    deleteWorkOrderC32A(id: $ids)
  }
`;
