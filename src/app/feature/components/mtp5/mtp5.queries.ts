import { gql } from 'apollo-angular';

export const GET_ALL_Mtp5 = gql`
  query mtp5Aggregates($page: PaginateDTO!) {
    mtp5Aggregates(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp5 = gql`
  mutation createMtp5($input: CreateMtp5Input!) {
    createMtp5(createMtp5: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp5 = gql`
  mutation updateMtp5($input: UpdateMtp5Input!) {
    updateMtp5(updateMtp5: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp5 = gql`
  mutation deleteMtp5($ids: [ID!]!) {
    deleteMtp5(id: $ids)
  }
`;
