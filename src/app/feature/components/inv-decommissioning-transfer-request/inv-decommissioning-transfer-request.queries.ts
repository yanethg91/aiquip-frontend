import { gql } from 'apollo-angular';

export const GET_ALL_InvDecommissioningTransferRequest = gql`
  query invDecommissioningTransferRequestRecords($page: PaginateDTO!) {
    invDecommissioningTransferRequestRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        sigla
        transferVariant
        reason
        status
        requestDate
        approverName
        approvalDate
      }
    }
  }
`;

export const CREATE_CreateInvDecommissioningTransferRequest = gql`
  mutation createInvDecommissioningTransferRequest($input: CreateInvDecommissioningTransferRequestInput!) {
    createInvDecommissioningTransferRequest(createInvDecommissioningTransferRequest: $input) {
        id
        entityCode
        sigla
        transferVariant
        reason
        status
        requestDate
        approverName
        approvalDate
      }
  }
`;

export const UPDATE_UpdateInvDecommissioningTransferRequest = gql`
  mutation updateInvDecommissioningTransferRequest($input: UpdateInvDecommissioningTransferRequestInput!) {
    updateInvDecommissioningTransferRequest(updateInvDecommissioningTransferRequest: $input) {
        id
        entityCode
        sigla
        transferVariant
        reason
        status
        requestDate
        approverName
        approvalDate
      }
  }
`;

export const REMOVE_DeleteInvDecommissioningTransferRequest = gql`
  mutation deleteInvDecommissioningTransferRequest($ids: [String!]!) {
    deleteInvDecommissioningTransferRequest(id: $ids)
  }
`;
