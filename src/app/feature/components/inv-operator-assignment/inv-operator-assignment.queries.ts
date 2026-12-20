import { gql } from 'apollo-angular';

export const GET_ALL_InvOperatorAssignment = gql`
  query invOperatorAssignmentRecords($page: PaginateDTO!) {
    invOperatorAssignmentRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        operatorName
        laborFile
        fromDate
        toDate
      }
    }
  }
`;

export const CREATE_CreateInvOperatorAssignment = gql`
  mutation createInvOperatorAssignment($input: CreateInvOperatorAssignmentInput!) {
    createInvOperatorAssignment(createInvOperatorAssignment: $input) {
        id
        entityCode
        operatorName
        laborFile
        fromDate
        toDate
      }
  }
`;

export const UPDATE_UpdateInvOperatorAssignment = gql`
  mutation updateInvOperatorAssignment($input: UpdateInvOperatorAssignmentInput!) {
    updateInvOperatorAssignment(updateInvOperatorAssignment: $input) {
        id
        entityCode
        operatorName
        laborFile
        fromDate
        toDate
      }
  }
`;

export const REMOVE_DeleteInvOperatorAssignment = gql`
  mutation deleteInvOperatorAssignment($ids: [String!]!) {
    deleteInvOperatorAssignment(id: $ids)
  }
`;
