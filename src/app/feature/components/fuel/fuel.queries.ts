import { gql } from 'apollo-angular';

export const GET_ALL_FUEL = gql`
  query getFuel($page: PaginateDTO!) {
    getFuel(paginateDto: $page) {
      count
      items {
        id
        name
        fuelType {
          id
          name
        }
        description
        octaneRating
      }
    }
  }
`;

export const GET_ALL_FUEL_TYPES = gql`
  query getFuelType($page: PaginateDTO!) {
    getFuelType(paginateDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;

export const CREATE_FUEL = gql`
  mutation createFuel($input: CreateFuelInput!) {
    createFuel(createFuel: $input) {
      id
      name
      fuelType {
        id
        name
      }
      description
      octaneRating
    }
  }
`;

export const UPDATE_FUEL = gql`
  mutation updateFuel($input: UpdateFuelInput!) {
    updateFuel(updateFuel: $input) {
      id
      name
      fuelType {
        id
        name
      }
      description
      octaneRating
    }
  }
`;

export const REMOVE_FUEL = gql`
  mutation removeFuel($ids: [String!]!) {
    removeFuel(ids: $ids)
  }
`;
