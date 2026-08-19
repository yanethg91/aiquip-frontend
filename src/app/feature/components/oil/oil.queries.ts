import { gql } from 'apollo-angular';

export const GET_ALL_OIL = gql`
  query getOil($page: PaginateDTO!) {
    getOil(paginateDto: $page) {
      count
      items {
        id
        name
        applicationType
        oilType {
          id
          name
        }
        description
        manufacturer
        partNumber
        viscosityGrade
      }
    }
  }
`;

export const GET_ALL_OIL_TYPES = gql`
  query getOilType($page: PaginateDTO!) {
    getOilType(paginateDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;

export const CREATE_OIL = gql`
  mutation createOil($input: CreateOilInput!) {
    createOil(createOil: $input) {
      id
      name
      applicationType
      oilType {
        id
        name
      }
      description
      manufacturer
      partNumber
      viscosityGrade
    }
  }
`;

export const UPDATE_OIL = gql`
  mutation updateOil($input: UpdateOilInput!) {
    updateOil(updateOil: $input) {
      id
      name
      applicationType
      oilType {
        id
        name
      }
      description
      manufacturer
      partNumber
      viscosityGrade
    }
  }
`;

export const REMOVE_OIL = gql`
  mutation removeOil($ids: [String!]!) {
    removeOil(ids: $ids)
  }
`;
