import { gql } from 'apollo-angular';

export const GET_ALL_Form126_241 = gql`
  query form126_241Records($page: PaginateDTO!) {
    form126_241Records(paginationDto: $page) {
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

export const CREATE_CreateForm126_241 = gql`
  mutation createForm126_241($input: CreateForm126_241Input!) {
    createForm126_241(createForm126_241: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateForm126_241 = gql`
  mutation updateForm126_241($input: UpdateForm126_241Input!) {
    updateForm126_241(updateForm126_241: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteForm126_241 = gql`
  mutation deleteForm126_241($ids: [String!]!) {
    deleteForm126_241(id: $ids)
  }
`;
