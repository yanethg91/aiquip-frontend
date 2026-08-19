import { gql } from 'apollo-angular';

export const GET_ALL_OIL_TYPE = gql`
  query getOilType($page: PaginateDTO!) {
    getOilType(paginateDto: $page) {
      count
      items {
        id
        name
        description
      }
    }
  }
`;

export const CREATE_OIL_TYPE = gql`
  mutation createOilType($input: CreateOilTypeInput!) {
    createOilType(createOilType: $input) {
      id
      name
    }
  }
`;

export const UPDATE_OIL_TYPE = gql`
  mutation updateOilType($input: UpdateOilTypeInput!) {
    updateOilType(updateOilType: $input) {
      id
      name
    }
  }
`;

export const REMOVE_OIL_TYPE = gql`
  mutation removeOilType($ids: [String!]!) {
    removeOilType(ids: $ids)
  }
`;
