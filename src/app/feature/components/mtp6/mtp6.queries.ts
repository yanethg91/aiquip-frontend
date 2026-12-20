import { gql } from 'apollo-angular';

export const GET_ALL_Mtp6 = gql`
  query mtp6Records($page: PaginateDTO!) {
    mtp6Records(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp6 = gql`
  mutation createMtp6($input: CreateMtp6Input!) {
    createMtp6(createMtp6: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp6 = gql`
  mutation updateMtp6($input: UpdateMtp6Input!) {
    updateMtp6(updateMtp6: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp6 = gql`
  mutation deleteMtp6($ids: [ID!]!) {
    deleteMtp6(id: $ids)
  }
`;
