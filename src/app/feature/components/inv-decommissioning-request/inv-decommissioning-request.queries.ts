import { gql } from 'apollo-angular';

export const GET_ALL_InvDecommissioningRequest = gql`
  query invDecommissioningRequestRecords($page: PaginateDTO!) {
    invDecommissioningRequestRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        sigla
        cause
        components
        attachments
        status
        requestDate
        approverName
        approvalDate
      }
    }
  }
`;

export const CREATE_CreateInvDecommissioningRequest = gql`
  mutation createInvDecommissioningRequest($input: CreateInvDecommissioningRequestInput!) {
    createInvDecommissioningRequest(createInvDecommissioningRequest: $input) {
        id
        entityCode
        sigla
        cause
        components
        attachments
        status
        requestDate
        approverName
        approvalDate
      }
  }
`;

export const UPDATE_UpdateInvDecommissioningRequest = gql`
  mutation updateInvDecommissioningRequest($input: UpdateInvDecommissioningRequestInput!) {
    updateInvDecommissioningRequest(updateInvDecommissioningRequest: $input) {
        id
        entityCode
        sigla
        cause
        components
        attachments
        status
        requestDate
        approverName
        approvalDate
      }
  }
`;

export const REMOVE_DeleteInvDecommissioningRequest = gql`
  mutation deleteInvDecommissioningRequest($ids: [String!]!) {
    deleteInvDecommissioningRequest(id: $ids)
  }
`;
