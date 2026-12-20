import { gql } from 'apollo-angular';

export const GET_ALL_FuelConsumption = gql`
  query fuelConsumptionRecords($page: PaginateDTO!) {
    fuelConsumptionRecords(paginationDto: $page) {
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

export const CREATE_CreateFuelConsumption = gql`
  mutation createFuelConsumption($input: CreateFuelConsumptionInput!) {
    createFuelConsumption(createFuelConsumption: $input) {
        id
        entityCode
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateFuelConsumption = gql`
  mutation updateFuelConsumption($input: UpdateFuelConsumptionInput!) {
    updateFuelConsumption(updateFuelConsumption: $input) {
        id
        entityCode
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteFuelConsumption = gql`
  mutation deleteFuelConsumption($ids: [String!]!) {
    deleteFuelConsumption(id: $ids)
  }
`;
