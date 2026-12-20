import { gql } from 'apollo-angular';

export const GET_ALL_Tariff = gql`
  query tariffRecords($page: PaginateDTO!) {
    tariffRecords(paginationDto: $page) {
      count
      items {
        id
        year
        month
        brigade
      }
    }
  }
`;

export const CREATE_CreateTariff = gql`
  mutation createTariff($input: CreateTariffInput!) {
    createTariff(createTariff: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateTariff = gql`
  mutation updateTariff($input: UpdateTariffInput!) {
    updateTariff(updateTariff: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteTariff = gql`
  mutation deleteTariff($ids: [String!]!) {
    deleteTariff(id: $ids)
  }
`;
