import { gql } from 'apollo-angular';

export const GET_ALL_GREASE = gql`
  query getGrease($page: PaginateDTO!) {
    getGrease(paginateDto: $page) {
      count
      items {
        id
        name
        greaseType {
          id
          name
        }
        description
        manufacturer
        partNumber
      }
    }
  }
`;

export const GET_ALL_GREASE_TYPES = gql`
  query getGreaseType($page: PaginateDTO!) {
    getGreaseType(paginateDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;

export const CREATE_GREASE = gql`
  mutation createGrease($input: CreateGreaseInput!) {
    createGrease(createGrease: $input) {
      id
      name
      greaseType {
        id
        name
      }
      description
      manufacturer
      partNumber
    }
  }
`;

export const UPDATE_GREASE = gql`
  mutation updateGrease($input: UpdateGreaseInput!) {
    updateGrease(updateGrease: $input) {
      id
      name
      greaseType {
        id
        name
      }
      description
      manufacturer
      partNumber
    }
  }
`;

export const REMOVE_GREASE = gql`
  mutation removeGrease($ids: [String!]!) {
    removeGrease(ids: $ids)
  }
`;
