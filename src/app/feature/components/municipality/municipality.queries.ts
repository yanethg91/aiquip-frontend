import { gql } from 'apollo-angular';

export const GET_ALL_Municipality = gql`
  query municipality($page: PaginateDTO!) {
    municipality(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Municipality = gql`
  mutation createMunicipality($input: CreateMunicipalityInput!) {
    createMunicipality(createMunicipality: $input) {
      id
    }
  }
`;
export const UPDATE_Municipality = gql`
  mutation updateMunicipality($input: UpdateMunicipalityInput!) {
    updateMunicipality(updateMunicipality: $input) {
      id
    }
  }
`;
export const REMOVE_Municipality = gql`
  mutation deleteMunicipality($ids: [ID!]!) {
    deleteMunicipality(id: $ids)
  }
`;
