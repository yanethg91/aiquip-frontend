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

export const FIND_ORGANISM_PARENT_BY_LEGAL_PERSON_ID = gql`
  query findLegalPersonOrganismParent($id: String!) {
    findLegalPersonOrganismParent(legalPersonId: $id) {
      id
      registryCode
      initials
      name
      municipality {
        id
        name
        province {
          id
          name
        }
      }
    }
  }
`;

export const GET_DIRECT_CHILD_OF_NATION = gql`
  query findDirectChildNacionFromBranch($id: String!) {
    findDirectChildNacionFromBranch(id: $id) {
      id
      name
      structure {
        parent {
          id
        }
      }
    }
  }
`;
