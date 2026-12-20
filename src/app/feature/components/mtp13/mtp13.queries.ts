import { gql } from 'apollo-angular';

export const GET_ALL_Mtp13 = gql`
  query mtp13Records($page: PaginateDTO!) {
    mtp13Records(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp13 = gql`
  mutation createMtp13($input: CreateMtp13Input!) {
    createMtp13(createMtp13: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp13 = gql`
  mutation updateMtp13($input: UpdateMtp13Input!) {
    updateMtp13(updateMtp13: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp13 = gql`
  mutation deleteMtp13($ids: [ID!]!) {
    deleteMtp13(id: $ids)
  }
`;
