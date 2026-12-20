import { gql } from 'apollo-angular';

export const GET_ALL_Form126_254 = gql`
  query form126_254Records($page: PaginateDTO!) {
    form126_254Records(paginationDto: $page) {
      count
      items {
        id
        year
        month
        brigade
      }
    }
  }
`;

export const CREATE_CreateForm126_254 = gql`
  mutation createForm126_254($input: CreateForm126_254Input!) {
    createForm126_254(createForm126_254: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateForm126_254 = gql`
  mutation updateForm126_254($input: UpdateForm126_254Input!) {
    updateForm126_254(updateForm126_254: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteForm126_254 = gql`
  mutation deleteForm126_254($ids: [String!]!) {
    deleteForm126_254(id: $ids)
  }
`;
