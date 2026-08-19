import { gql } from 'apollo-angular';

export const GET_ALL_GREASE_TYPE = gql`
  query getGreaseType($page: PaginateDTO!) {
    getGreaseType(paginateDto: $page) {
      count
      items {
        id
        name
        description
      }
    }
  }
`;

export const CREATE_GREASE_TYPE = gql`
  mutation createGreaseType($input: CreateGreaseTypeInput!) {
    createGreaseType(createGreaseType: $input) {
      id
      name
    }
  }
`;

export const UPDATE_GREASE_TYPE = gql`
  mutation updateGreaseType($input: UpdateGreaseTypeInput!) {
    updateGreaseType(updateGreaseType: $input) {
      id
      name
    }
  }
`;

export const REMOVE_GREASE_TYPE = gql`
  mutation removeGreaseType($ids: [String!]!) {
    removeGreaseType(ids: $ids)
  }
`;
