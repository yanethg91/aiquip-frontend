import { gql } from 'apollo-angular';

export const GET_ALL_LegalPerson = gql`
  query findAllPaginationLegalPerson($page: PaginateDTO!) {
    findAllPaginationLegalPerson(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_LegalPerson = gql`
  mutation createLegalPerson($input: CreateLegalPersonInput!) {
    createLegalPerson(createLegalPerson: $input) {
      id
    }
  }
`;
export const UPDATE_LegalPerson = gql`
  mutation updateLegalPerson($input: UpdateLegalPersonInput!) {
    updateLegalPerson(updateLegalPerson: $input) {
      id
    }
  }
`;
export const REMOVE_LegalPerson = gql`
  mutation deleteLegalPerson($ids: [ID!]!) {
    deleteLegalPerson(id: $ids)
  }
`;
