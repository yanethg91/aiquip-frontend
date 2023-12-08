import { gql } from 'apollo-angular';

export const GET_REQUESTS_FOR_TRANSFERS_DOWNGRADES = gql`
  query GetRequestsForTransfersDowngrades($paginationDto: PaginateDTO!) {
    getRequestsForTransfersDowngrades(paginationDto: $paginationDto) {
      count
      items {
        noSolicitud
        noInventario
        entidadEmisora
        entidadReceptora
        fechaDeSolicitud
        estado
        tipoDeTraslado
      }
    }
  }
`;
export const CREATE_RFTD = gql`
  mutation createBrand($input: CreateBrandInput!) {
    createBrand(createBrand: $input) {
      id
      name
    }
  }
`;
