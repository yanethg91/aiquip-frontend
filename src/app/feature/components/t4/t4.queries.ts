import { gql } from 'apollo-angular';

export const GET_ALL_T4 = gql`
  query t4Tags($page: PaginateDTO!) {
    t4Tags(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_T4 = gql`
  mutation createT4($input: CreateT4Input!) {
    createT4(createT4: $input) {
      id
    }
  }
`;
export const UPDATE_T4 = gql`
  mutation updateT4($input: UpdateT4Input!) {
    updateT4(updateT4: $input) {
      id
    }
  }
`;
export const REMOVE_T4 = gql`
  mutation deleteT4($ids: [ID!]!) {
    deleteT4(id: $ids)
  }
`;
