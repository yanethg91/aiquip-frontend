import { gql } from 'apollo-angular';

export const FIND_ALL_PAGINATION_STRUCTURE = gql`
  query findAllPaginationStructure($page: IPaginateDTO!) {
    findAllPaginationStructure(page: $page) {
      items {
        id
        parentId
        organizationId
        legalPerson {
          id
          name
          registryCode
        }
      }
      meta {
        totalItems
        totalPages
      }
    }
  }
`;

export const GET_ORGANIZATION_ID_BY_LEGAL_PERSON = gql`
  query getOrganizationId($legalPersonId: String!) {
    organizationIdByLegalPerson(legalPersonId: $legalPersonId)
  }
`;
