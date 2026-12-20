import { gql } from 'apollo-angular';

export const GET_ALL_Nt3 = gql`
  query nt3Registers($page: PaginateDTO!) {
    nt3Registers(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Nt3 = gql`
  mutation createNt3($input: CreateNt3Input!) {
    createNt3(createNt3: $input) {
      id
    }
  }
`;
export const UPDATE_Nt3 = gql`
  mutation updateNt3($input: UpdateNt3Input!) {
    updateNt3(updateNt3: $input) {
      id
    }
  }
`;
export const REMOVE_Nt3 = gql`
  mutation deleteNt3($ids: [ID!]!) {
    deleteNt3(id: $ids)
  }
`;
