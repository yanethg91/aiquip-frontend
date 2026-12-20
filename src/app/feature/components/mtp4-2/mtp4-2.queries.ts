import { gql } from 'apollo-angular';

export const GET_ALL_Mtp42 = gql`
  query mtp42Records($page: PaginateDTO!) {
    mtp42Records(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp42 = gql`
  mutation createMtp42($input: CreateMtp42Input!) {
    createMtp42(createMtp42: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp42 = gql`
  mutation updateMtp42($input: UpdateMtp42Input!) {
    updateMtp42(updateMtp42: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp42 = gql`
  mutation deleteMtp42($ids: [ID!]!) {
    deleteMtp42(id: $ids)
  }
`;
