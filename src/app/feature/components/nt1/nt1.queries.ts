import { gql } from 'apollo-angular';

export const GET_ALL_Nt1 = gql`
  query nt1Receptions($page: PaginateDTO!) {
    nt1Receptions(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Nt1 = gql`
  mutation createNt1($input: CreateNt1Input!) {
    createNt1(createNt1: $input) {
      id
    }
  }
`;
export const UPDATE_Nt1 = gql`
  mutation updateNt1($input: UpdateNt1Input!) {
    updateNt1(updateNt1: $input) {
      id
    }
  }
`;
export const REMOVE_Nt1 = gql`
  mutation deleteNt1($ids: [ID!]!) {
    deleteNt1(id: $ids)
  }
`;
