import { gql } from 'apollo-angular';

export const GET_ALL_InvComponent = gql`
  query invComponentRecords($page: PaginateDTO!) {
    invComponentRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        sigla
        componentType
        componentSerial
        componentState
        deliveryDate
      }
    }
  }
`;

export const CREATE_CreateInvComponent = gql`
  mutation createInvComponent($input: CreateInvComponentInput!) {
    createInvComponent(createInvComponent: $input) {
        id
        entityCode
        sigla
        componentType
        componentSerial
        componentState
        deliveryDate
      }
  }
`;

export const UPDATE_UpdateInvComponent = gql`
  mutation updateInvComponent($input: UpdateInvComponentInput!) {
    updateInvComponent(updateInvComponent: $input) {
        id
        entityCode
        sigla
        componentType
        componentSerial
        componentState
        deliveryDate
      }
  }
`;

export const REMOVE_DeleteInvComponent = gql`
  mutation deleteInvComponent($ids: [String!]!) {
    deleteInvComponent(id: $ids)
  }
`;
