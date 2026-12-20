import { gql } from 'apollo-angular';

export const GET_ALL_ProductionC33 = gql`
  query productionC33Records($page: PaginateDTO!) {
    productionC33Records(paginationDto: $page) {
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

export const CREATE_CreateProductionC33 = gql`
  mutation createProductionC33($input: CreateProductionC33Input!) {
    createProductionC33(createProductionC33: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const UPDATE_UpdateProductionC33 = gql`
  mutation updateProductionC33($input: UpdateProductionC33Input!) {
    updateProductionC33(updateProductionC33: $input) {
        id
        year
        month
        brigade
      }
  }
`;

export const REMOVE_DeleteProductionC33 = gql`
  mutation deleteProductionC33($ids: [String!]!) {
    deleteProductionC33(id: $ids)
  }
`;
