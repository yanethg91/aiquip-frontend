import { gql } from 'apollo-angular';

export const GET_ALL_HistoricalSeries = gql`
  query historicalSeries($page: PaginateDTO!) {
    historicalSeries(paginationDto: $page) {
      count
      items {
        id
        entityCode
        year
        indicator
        value
      }
    }
  }
`;

export const CREATE_CreateHistoricalSeries = gql`
  mutation createHistoricalSeries($input: CreateHistoricalSeriesInput!) {
    createHistoricalSeries(createHistoricalSeries: $input) {
        id
        entityCode
        year
        indicator
        value
      }
  }
`;

export const UPDATE_UpdateHistoricalSeries = gql`
  mutation updateHistoricalSeries($input: UpdateHistoricalSeriesInput!) {
    updateHistoricalSeries(updateHistoricalSeries: $input) {
        id
        entityCode
        year
        indicator
        value
      }
  }
`;

export const REMOVE_DeleteHistoricalSeries = gql`
  mutation deleteHistoricalSeries($ids: [String!]!) {
    deleteHistoricalSeries(id: $ids)
  }
`;
