import { gql } from 'apollo-angular';

export const FIND_ALL_PAGINATION_LEGAL_PEOPLE = gql`
  query findAllPaginationLegalPerson($page: PaginateDTO!) {
    findAllPaginationLegalPerson(paginationDto: $page) {
      count
      items {
        id
        registryCode
        initials
        name
      }
    }
  }
`;
