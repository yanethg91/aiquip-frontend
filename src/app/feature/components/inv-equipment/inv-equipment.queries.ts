import { gql } from 'apollo-angular';

export const GET_ALL_InvEquipment = gql`
  query invEquipmentRecords($page: PaginateDTO!) {
    invEquipmentRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        sigla
        inventoryNumber
        uaNumber
        serialNumber
        motorSerial
        chassisNumber
        gpsNumber
      }
    }
  }
`;

export const CREATE_CreateInvEquipment = gql`
  mutation createInvEquipment($input: CreateInvEquipmentInput!) {
    createInvEquipment(input: $input) {
        id
        entityCode
        sigla
        inventoryNumber
        uaNumber
        serialNumber
        motorSerial
        chassisNumber
        gpsNumber
      }
  }
`;

export const UPDATE_UpdateInvEquipment = gql`
  mutation updateInvEquipment($input: UpdateInvEquipmentInput!) {
    updateInvEquipment(input: $input) {
        id
        entityCode
        sigla
        inventoryNumber
        uaNumber
        serialNumber
        motorSerial
        chassisNumber
        gpsNumber
      }
  }
`;

export const REMOVE_DeleteInvEquipment = gql`
  mutation deleteInvEquipment($ids: [String!]!) {
    deleteInvEquipment(id: $ids)
  }
`;
