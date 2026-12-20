import { gql } from 'apollo-angular';

export const GET_ALL_MTP1 = gql`
  query mtp1Plans($page: PaginateDTO!) {
    mtp1Plans(paginationDto: $page) {
      count
      items {
        id
        sigla
        planYear
        status
        createdAt
        updatedAt
      }
    }
  }
`;

export const CREATE_MTP1 = gql`
  mutation createMtp1($input: CreateMtp1Input!) {
    createMtp1(createMtp1: $input) {
      id
      sigla
      planYear
      status
    }
  }
`;

export const UPDATE_MTP1 = gql`
  mutation updateMtp1($input: UpdateMtp1Input!) {
    updateMtp1(updateMtp1: $input) {
      id
      sigla
      planYear
      status
    }
  }
`;

export const REMOVE_MTP1 = gql`
  mutation deleteMtp1($ids: [ID!]!) {
    deleteMtp1(id: $ids)
  }
`;
