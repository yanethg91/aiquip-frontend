import { gql } from 'apollo-angular';

export const GET_ALL_TireBattery = gql`
  query tireBatteryRecords($page: PaginateDTO!) {
    tireBatteryRecords(paginationDto: $page) {
      count
      items {
        id
        entityCode
        year
        month
        brigade
      }
    }
  }
`;

export const CREATE_CreateTireBattery = gql`
  mutation createTireBattery($input: CreateTireBatteryInput!) {
    createTireBattery(createTireBattery: $input) {
        id
        entityCode
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateTireBattery = gql`
  mutation updateTireBattery($input: UpdateTireBatteryInput!) {
    updateTireBattery(updateTireBattery: $input) {
        id
        entityCode
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteTireBattery = gql`
  mutation deleteTireBattery($ids: [String!]!) {
    deleteTireBattery(id: $ids)
  }
`;
