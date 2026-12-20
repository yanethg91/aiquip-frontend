import { gql } from 'apollo-angular';

export const GET_ALL_InvTransfer = gql`
  query invTransferRecords($page: PaginateDTO!) {
    invTransferRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        sigla
        transferType
        fromUeb
        toUeb
        fromCompany
        toCompany
      }
    }
  }
`;

export const CREATE_CreateInvTransfer = gql`
  mutation createInvTransfer($input: CreateInvTransferInput!) {
    createInvTransfer(createInvTransfer: $input) {
        id
        entityCode
        sigla
        transferType
        fromUeb
        toUeb
        fromCompany
        toCompany
      }
  }
`;

export const UPDATE_UpdateInvTransfer = gql`
  mutation updateInvTransfer($input: UpdateInvTransferInput!) {
    updateInvTransfer(updateInvTransfer: $input) {
        id
        entityCode
        sigla
        transferType
        fromUeb
        toUeb
        fromCompany
        toCompany
      }
  }
`;

export const REMOVE_DeleteInvTransfer = gql`
  mutation deleteInvTransfer($ids: [String!]!) {
    deleteInvTransfer(id: $ids)
  }
`;
