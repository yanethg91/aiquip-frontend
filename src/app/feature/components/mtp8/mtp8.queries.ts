import { gql } from 'apollo-angular';

export const GET_ALL_Mtp8 = gql`
  query mtp8SpareParts($page: PaginateDTO!) {
    mtp8SpareParts(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp8 = gql`
  mutation createMtp8($input: CreateMtp8Input!) {
    createMtp8(createMtp8: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp8 = gql`
  mutation updateMtp8($input: UpdateMtp8Input!) {
    updateMtp8(updateMtp8: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp8 = gql`
  mutation deleteMtp8($ids: [ID!]!) {
    deleteMtp8(id: $ids)
  }
`;
