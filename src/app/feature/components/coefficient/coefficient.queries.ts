import { gql } from 'apollo-angular';

export const GET_ALL_COEFFICIENT = gql`
  query getCoefficient($page: PaginateDTO!) {
    getCoefficient(paginateDto: $page) {
      count
      items {
        id
        type
        name
        value
        description
      }
    }
  }
`;

export const CREATE_COEFFICIENT = gql`
  mutation createCoefficient($input: CreateCoefficientInput!) {
    createCoefficient(createCoefficient: $input) {
      id
      type
      name
      value
    }
  }
`;

export const UPDATE_COEFFICIENT = gql`
  mutation updateCoefficient($input: UpdateCoefficientInput!) {
    updateCoefficient(updateCoefficient: $input) {
      id
      type
      name
      value
    }
  }
`;

export const REMOVE_COEFFICIENT = gql`
  mutation removeCoefficient($ids: [String!]!) {
    removeCoefficient(ids: $ids)
  }
`;
