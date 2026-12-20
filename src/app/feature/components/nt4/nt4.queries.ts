import { gql } from 'apollo-angular';

export const GET_ALL_Nt4 = gql`
  query nt4ProductionOrders($page: PaginateDTO!) {
    nt4ProductionOrders(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Nt4 = gql`
  mutation createNt4($input: CreateNt4Input!) {
    createNt4(createNt4: $input) {
      id
    }
  }
`;
export const UPDATE_Nt4 = gql`
  mutation updateNt4($input: UpdateNt4Input!) {
    updateNt4(updateNt4: $input) {
      id
    }
  }
`;
export const REMOVE_Nt4 = gql`
  mutation deleteNt4($ids: [ID!]!) {
    deleteNt4(id: $ids)
  }
`;
