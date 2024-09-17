import { gql } from 'apollo-angular';

export const GET_ALL_LEGAL_PERSONS = gql`
  query findAllPaginationLegalPerson($page: PaginateDTO!) {
    findAllPaginationLegalPerson(paginationDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;
