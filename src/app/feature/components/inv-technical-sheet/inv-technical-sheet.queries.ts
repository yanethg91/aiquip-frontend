import { gql } from 'apollo-angular';

export const GET_ALL_InvTechnicalSheet = gql`
  query invTechnicalSheetRecords($page: PaginateDTO!) {
    invTechnicalSheetRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        sigla
        baseParameters
        motorBrand
        motorModel
        motorPower
        motorSerial
      }
    }
  }
`;

export const CREATE_CreateInvTechnicalSheet = gql`
  mutation createInvTechnicalSheet($input: CreateInvTechnicalSheetInput!) {
    createInvTechnicalSheet(createInvTechnicalSheet: $input) {
        id
        entityCode
        sigla
        baseParameters
        motorBrand
        motorModel
        motorPower
        motorSerial
      }
  }
`;

export const UPDATE_UpdateInvTechnicalSheet = gql`
  mutation updateInvTechnicalSheet($input: UpdateInvTechnicalSheetInput!) {
    updateInvTechnicalSheet(updateInvTechnicalSheet: $input) {
        id
        entityCode
        sigla
        baseParameters
        motorBrand
        motorModel
        motorPower
        motorSerial
      }
  }
`;

export const REMOVE_DeleteInvTechnicalSheet = gql`
  mutation deleteInvTechnicalSheet($ids: [String!]!) {
    deleteInvTechnicalSheet(id: $ids)
  }
`;
