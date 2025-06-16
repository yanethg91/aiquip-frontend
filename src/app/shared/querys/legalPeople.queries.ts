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
        municipality {
          province {
            id
            name
          }
        }
      }
    }
  }
`;

export const FIND_ONE_LEGAL_PERSON_BY_ID = gql`
  query findOneLegalPersonById($id: String!) {
    findOneLegalPersonById(id: $id) {
      id
      name
      initials
      registryCode
      municipality {
        province {
          id
          name
        }
      }
    }
  }
`;
