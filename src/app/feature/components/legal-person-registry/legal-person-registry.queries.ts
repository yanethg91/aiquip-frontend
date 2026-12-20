import { gql } from 'apollo-angular';

export const GET_ALL_LegalPersonRegistry = gql`
  query getLegalPersonRegistry($page: PaginateDTO!) {
    getLegalPersonRegistry(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_LegalPersonRegistry = gql`
  mutation createLegalPersonRegistry($input: CreateLegalPersonRegistryInput!) {
    createLegalPersonRegistry(createLegalPersonRegistry: $input) {
      id
    }
  }
`;
export const UPDATE_LegalPersonRegistry = gql`
  mutation updateLegalPersonRegistry($input: UpdateLegalPersonRegistryInput!) {
    updateLegalPersonRegistry(updateLegalPersonRegistry: $input) {
      id
    }
  }
`;
export const REMOVE_LegalPersonRegistry = gql`
  mutation deleteLegalPersonRegistry($ids: [ID!]!) {
    deleteLegalPersonRegistry(id: $ids)
  }
`;
