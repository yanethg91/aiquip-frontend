import { gql } from 'apollo-angular';

export const GET_ALL_Country = gql`
  query getCountry($page: PaginateDTO!) {
    getCountry(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Country = gql`
  mutation createCountry($input: CreateCountryInput!) {
    createCountry(createCountry: $input) {
      id
    }
  }
`;
export const UPDATE_Country = gql`
  mutation updateCountry($input: UpdateCountryInput!) {
    updateCountry(updateCountry: $input) {
      id
    }
  }
`;
export const REMOVE_Country = gql`
  mutation deleteCountry($ids: [ID!]!) {
    deleteCountry(id: $ids)
  }
`;
