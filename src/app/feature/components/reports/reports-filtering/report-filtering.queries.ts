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

export const GET_ALL_CHILDRENS_NACION = gql`
  query findLegalPersonInmediateChilds($id: String!) {
    findLegalPersonInmediateChilds(legalPersonId: $id) {
      id
      name
    }
  }
`;
