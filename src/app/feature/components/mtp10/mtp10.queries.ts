import { gql } from 'apollo-angular';

export const GET_ALL_Mtp10 = gql`
  query mtp10Warnings($page: PaginateDTO!) {
    mtp10Warnings(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp10 = gql`
  mutation createMtp10($input: CreateMtp10Input!) {
    createMtp10(createMtp10: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp10 = gql`
  mutation updateMtp10($input: UpdateMtp10Input!) {
    updateMtp10(updateMtp10: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp10 = gql`
  mutation deleteMtp10($ids: [ID!]!) {
    deleteMtp10(id: $ids)
  }
`;
