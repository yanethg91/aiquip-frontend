import { gql } from 'apollo-angular';

export const GET_ALL_Nt2 = gql`
  query nt2WorkOrders($page: PaginateDTO!) {
    nt2WorkOrders(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Nt2 = gql`
  mutation createNt2($input: CreateNt2Input!) {
    createNt2(createNt2: $input) {
      id
    }
  }
`;
export const UPDATE_Nt2 = gql`
  mutation updateNt2($input: UpdateNt2Input!) {
    updateNt2(updateNt2: $input) {
      id
    }
  }
`;
export const REMOVE_Nt2 = gql`
  mutation deleteNt2($ids: [ID!]!) {
    deleteNt2(id: $ids)
  }
`;
