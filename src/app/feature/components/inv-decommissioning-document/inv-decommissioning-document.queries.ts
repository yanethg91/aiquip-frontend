import { gql } from 'apollo-angular';

export const GET_ALL_InvDecommissioningDocument = gql`
  query invDecommissioningDocumentRecords($page: PaginateDTO!) {
    invDecommissioningDocumentRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        sigla
        documentType
        content
        documentDate
        filePath
      }
    }
  }
`;

export const CREATE_CreateInvDecommissioningDocument = gql`
  mutation createInvDecommissioningDocument($input: CreateInvDecommissioningDocumentInput!) {
    createInvDecommissioningDocument(createInvDecommissioningDocument: $input) {
        id
        entityCode
        sigla
        documentType
        content
        documentDate
        filePath
      }
  }
`;

export const UPDATE_UpdateInvDecommissioningDocument = gql`
  mutation updateInvDecommissioningDocument($input: UpdateInvDecommissioningDocumentInput!) {
    updateInvDecommissioningDocument(updateInvDecommissioningDocument: $input) {
        id
        entityCode
        sigla
        documentType
        content
        documentDate
        filePath
      }
  }
`;

export const REMOVE_DeleteInvDecommissioningDocument = gql`
  mutation deleteInvDecommissioningDocument($ids: [String!]!) {
    deleteInvDecommissioningDocument(id: $ids)
  }
`;
