import { gql } from 'apollo-angular';

export const GET_ALL_InvWeeklyParalysis = gql`
  query invWeeklyParalysisRecords($page: PaginateDTO!) {
    invWeeklyParalysisRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        typeCode
        weekNumber
        year
        totalInventory
        paralyzedInventory
        activePark
      }
    }
  }
`;

export const CREATE_CreateInvWeeklyParalysis = gql`
  mutation createInvWeeklyParalysis($input: CreateInvWeeklyParalysisInput!) {
    createInvWeeklyParalysis(createInvWeeklyParalysis: $input) {
        id
        entityCode
        typeCode
        weekNumber
        year
        totalInventory
        paralyzedInventory
        activePark
      }
  }
`;

export const UPDATE_UpdateInvWeeklyParalysis = gql`
  mutation updateInvWeeklyParalysis($input: UpdateInvWeeklyParalysisInput!) {
    updateInvWeeklyParalysis(updateInvWeeklyParalysis: $input) {
        id
        entityCode
        typeCode
        weekNumber
        year
        totalInventory
        paralyzedInventory
        activePark
      }
  }
`;

export const REMOVE_DeleteInvWeeklyParalysis = gql`
  mutation deleteInvWeeklyParalysis($ids: [String!]!) {
    deleteInvWeeklyParalysis(id: $ids)
  }
`;
