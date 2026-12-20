import { gql } from 'apollo-angular';

export const GET_ALL_Province = gql`
  query getProvince($page: PaginateDTO!) {
    getProvince(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Province = gql`
  mutation createProvince($input: CreateProvinceInput!) {
    createProvince(createProvince: $input) {
      id
    }
  }
`;
export const UPDATE_Province = gql`
  mutation updateProvince($input: UpdateProvinceInput!) {
    updateProvince(updateProvince: $input) {
      id
    }
  }
`;
export const REMOVE_Province = gql`
  mutation deleteProvince($ids: [ID!]!) {
    deleteProvince(id: $ids)
  }
`;
