import { gql } from 'apollo-angular';

export const GET_ALL_Mtp11 = gql`
  query mtp11Logbook($page: PaginateDTO!) {
    mtp11Logbook(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp11 = gql`
  mutation createMtp11($input: CreateMtp11Input!) {
    createMtp11(createMtp11: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp11 = gql`
  mutation updateMtp11($input: UpdateMtp11Input!) {
    updateMtp11(updateMtp11: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp11 = gql`
  mutation deleteMtp11($ids: [ID!]!) {
    deleteMtp11(id: $ids)
  }
`;
