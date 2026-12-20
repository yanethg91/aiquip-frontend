import { gql } from 'apollo-angular';

export const GET_ALL_Mtp9 = gql`
  query mtp9Reports($page: PaginateDTO!) {
    mtp9Reports(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp9 = gql`
  mutation createMtp9($input: CreateMtp9Input!) {
    createMtp9(createMtp9: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp9 = gql`
  mutation updateMtp9($input: UpdateMtp9Input!) {
    updateMtp9(updateMtp9: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp9 = gql`
  mutation deleteMtp9($ids: [ID!]!) {
    deleteMtp9(id: $ids)
  }
`;
