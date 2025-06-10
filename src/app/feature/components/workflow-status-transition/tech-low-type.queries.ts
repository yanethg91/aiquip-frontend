import { gql } from 'apollo-angular';

export const GET_ALL_TECH_LOW_TYPES = gql`
  query findAllPaginatedTechLowTypes($page: PaginateDTO!) {
    findAllPaginatedTechLowTypes(paginationDto: $page) {
      count
      items {
        id
        name
        typeId
      }
    }
  }
`;

export const GET_ALL_TECH_LOW_TYPES_WITHOUT_PAGINATION = gql`
  query findAllTechLowType {
    findAllTechLowType {
      id
      name
      typeId
    }
  }
`;

export const GET_TECH_LOW_TYPE_BY_TYPE_ID = gql`
  query findOneByTypeid($typeId: Int!) {
    findOneTechLowTypeByTypeId(typeId: $typeId) {
      id
      name
      typeId
    }
  }
`;

export const GET_TECH_LOW_TYPE_BY_TYPE_ID = gql`
  query findOneByTypeid($typeId: Int!) {
    findOneTechLowTypeByTypeId(typeId: $typeId) {
      id
      name
      typeId
    }
  }
`;
