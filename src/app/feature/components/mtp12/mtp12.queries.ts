import { gql } from 'apollo-angular';

export const GET_ALL_Mtp12 = gql`
  query mtp12Norms($page: PaginateDTO!) {
    mtp12Norms(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp12 = gql`
  mutation createMtp12($input: CreateMtp12Input!) {
    createMtp12(createMtp12: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp12 = gql`
  mutation updateMtp12($input: UpdateMtp12Input!) {
    updateMtp12(updateMtp12: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp12 = gql`
  mutation deleteMtp12($ids: [ID!]!) {
    deleteMtp12(id: $ids)
  }
`;
