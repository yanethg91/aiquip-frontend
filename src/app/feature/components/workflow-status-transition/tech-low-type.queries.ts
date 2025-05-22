import { gql } from 'apollo-angular';

export const GET_ALL_TECH_LOW_TYPES = gql`
  query findAllPaginatedTechLowTypes($page: PaginateDTO!) {
    findAllPaginatedTechLowTypes(paginationDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;

export const GET_ALL_TECH_LOW_TYPES_WITHOUT_PAGINATION = gql`
  query findAllTechLowType {
    findAllTechLowType {
      id
      name
    }
  }
`;
