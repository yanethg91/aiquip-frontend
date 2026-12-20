import { gql } from 'apollo-angular';

export const GET_ALL_AuditLog = gql`
  query auditLogs($page: PaginateDTO!) {
    auditLogs(paginationDto: $page) {
      count
      items {
        id
        entityCode
        action
        tableName
        recordId
        oldValues
        newValues
        userId
        createdAt
      }
    }
  }
`;

export const CREATE_CreateAuditLog = gql`
  mutation createAuditLog($input: CreateAuditLogInput!) {
    createAuditLog(createAuditLog: $input) {
        id
        entityCode
        action
        tableName
        recordId
        oldValues
        newValues
        userId
        createdAt
      }
  }
`;

export const UPDATE_UpdateAuditLog = gql`
  mutation updateAuditLog($input: UpdateAuditLogInput!) {
    updateAuditLog(updateAuditLog: $input) {
        id
        entityCode
        action
        tableName
        recordId
        oldValues
        newValues
        userId
        createdAt
      }
  }
`;

export const REMOVE_DeleteAuditLog = gql`
  mutation deleteAuditLog($ids: [String!]!) {
    deleteAuditLog(id: $ids)
  }
`;
