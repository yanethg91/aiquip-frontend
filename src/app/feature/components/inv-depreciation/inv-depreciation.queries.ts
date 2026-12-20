import { gql } from 'apollo-angular';

export const GET_ALL_InvDepreciation = gql`
  query invDepreciationRecords($page: PaginateDTO!) {
    invDepreciationRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        sigla
        year
        initialValue
        appraisalValue
        majorRepairCost
        accumulatedDepreciation
      }
    }
  }
`;

export const CREATE_CreateInvDepreciation = gql`
  mutation createInvDepreciation($input: CreateInvDepreciationInput!) {
    createInvDepreciation(createInvDepreciation: $input) {
        id
        entityCode
        sigla
        year
        initialValue
        appraisalValue
        majorRepairCost
        accumulatedDepreciation
      }
  }
`;

export const UPDATE_UpdateInvDepreciation = gql`
  mutation updateInvDepreciation($input: UpdateInvDepreciationInput!) {
    updateInvDepreciation(updateInvDepreciation: $input) {
        id
        entityCode
        sigla
        year
        initialValue
        appraisalValue
        majorRepairCost
        accumulatedDepreciation
      }
  }
`;

export const REMOVE_DeleteInvDepreciation = gql`
  mutation deleteInvDepreciation($ids: [String!]!) {
    deleteInvDepreciation(id: $ids)
  }
`;
