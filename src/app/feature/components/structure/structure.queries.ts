import { gql } from 'apollo-angular';

export const GET_ALL_Structure = gql`
  query findAllStructures($page: PaginateDTO!) {
    findAllStructures(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Structure = gql`
  mutation createStructure($input: CreateStructureInput!) {
    createStructure(createStructure: $input) {
      id
    }
  }
`;
export const UPDATE_Structure = gql`
  mutation updateStructure($input: UpdateStructureInput!) {
    updateStructure(updateStructure: $input) {
      id
    }
  }
`;
export const REMOVE_Structure = gql`
  mutation deleteStructure($ids: [ID!]!) {
    deleteStructure(id: $ids)
  }
`;
