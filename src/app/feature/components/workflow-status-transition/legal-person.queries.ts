import { gql } from 'apollo-angular';

export const GET_ALL_LEGAL_PERSONS = gql`
  query findAllPaginationLegalPerson($page: PaginateDTO!) {
    findAllPaginationLegalPerson(paginationDto: $page) {
      count
      items {
        id
        name
        registryCode
      }
    }
  }
`;

export const GET_ALL_LEGAL_PERSON_EXCEPT_NATION = gql`
  query findAllExceptNation($page: PaginateDTO!) {
    findAllExceptNation(paginationDto: $page) {
      count
      items {
        id
        name
        registryCode
      }
    }
  }
`;

export const FIND_ONE_LEGAL_PERSON_BY_ID = gql`
  query findOneLegalPersonById($id: String!) {
    findOneLegalPersonById(id: $id) {
      id
      name
      registryCode
    }
  }
`;
