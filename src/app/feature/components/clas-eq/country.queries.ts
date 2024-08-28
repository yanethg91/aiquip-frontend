import { gql } from 'apollo-angular';

export const FIND_ALL_PAGINATION_COUNTRY = gql`
  query getCountry($page: PaginateDTO!) {
    getCountry(paginationDto: $page) {
      count
      items {
        id
        name
        code
      }
    }
  }
`;

export const FIND_ONE_BY_ID_COUNTRY = gql`
  query findOne($id: String!) {
    findOne(id: $id) {
      id
      name
      code
    }
  }
`;

export const GET_COUNTRY_CODE_BY_NAME = gql`
  query getCountryCodeByName($name: String!) {
    getCountryCodeByName(name: $name) {
      id
      name
      code
    }
  }
`;
