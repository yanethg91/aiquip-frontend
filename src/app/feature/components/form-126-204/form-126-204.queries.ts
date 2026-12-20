import { gql } from 'apollo-angular';

export const GET_ALL_Form126_204 = gql`
  query form126_204Records($page: PaginateDTO!) {
    form126_204Records(paginationDto: $page) {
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

export const CREATE_CreateForm126_204 = gql`
  mutation createForm126_204($input: CreateForm126_204Input!) {
    createForm126_204(createForm126_204: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateForm126_204 = gql`
  mutation updateForm126_204($input: UpdateForm126_204Input!) {
    updateForm126_204(updateForm126_204: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteForm126_204 = gql`
  mutation deleteForm126_204($ids: [String!]!) {
    deleteForm126_204(id: $ids)
  }
`;
