import { gql } from 'apollo-angular';

export const GET_INSUMOS = gql`
  query getInsumo($page: PaginateDTO!) {
    getInsumo(paginateDto: $page) {
      count
      items {
        id
        description
        classification
        currentPrice
      }
    }
  }
`;

export const CREATE_INSUMOS_FROM_NOMENCLATORS = gql`
  mutation createInsumosFromNomenclators($input: CreateInsumosBatchInput!) {
    createInsumosFromNomenclators(input: $input) {
      id
      description
      classification
    }
  }
`;

export const UPDATE_INSUMO = gql`
  mutation updateInsumo($input: UpdateInsumoInput!) {
    updateInsumo(updateInsumo: $input) {
      id
      description
      classification
    }
  }
`;

export const REMOVE_INSUMO = gql`
  mutation removeInsumo($ids: [String!]!) {
    removeInsumo(ids: $ids)
  }
`;

export const GET_INSUMO_PRICES = gql`
  query getInsumoPrices($insumoId: String!) {
    getInsumoPrices(insumoId: $insumoId) {
      id
      price
      startDate
      isCurrent
    }
  }
`;

export const ADD_INSUMO_PRICE = gql`
  mutation addInsumoPrice($input: CreateInsumoPriceInput!) {
    addInsumoPrice(input: $input) {
      id
      price
      startDate
      isCurrent
    }
  }
`;

export const REMOVE_INSUMO_PRICE = gql`
  mutation removeInsumoPrice($id: String!) {
    removeInsumoPrice(id: $id)
  }
`;

export const GET_ALL_FUEL = gql`
  query getFuel($page: PaginateDTO!) {
    getFuel(paginateDto: $page) {
      count
      items {

        id
        name
      }
    }
  }
`;

export const GET_ALL_GREASE = gql`
  query getGrease($page: PaginateDTO!) {
    getGrease(paginateDto: $page) {
      count
      items {

        id
        name
      }
    }
  }
`;

export const GET_ALL_OIL = gql`
  query getOil($page: PaginateDTO!) {
    getOil(paginateDto: $page) {
      count
      items {
        id
        name
        applicationType

      }
    }
  }
`;

