import { gql } from 'apollo-angular';

export const GET_ALL_DigitalExpediente = gql`
  query digitalExpedientes($page: PaginateDTO!) {
    digitalExpedientes(paginationDto: $page) {
      count
      items {
        id
        entityCode
        year
        documentType
        documentNumber
        filePath
      }
    }
  }
`;

export const CREATE_CreateDigitalExpediente = gql`
  mutation createDigitalExpediente($input: CreateDigitalExpedienteInput!) {
    createDigitalExpediente(createDigitalExpediente: $input) {
        id
        entityCode
        year
        documentType
        documentNumber
        filePath
      }
  }
`;

export const UPDATE_UpdateDigitalExpediente = gql`
  mutation updateDigitalExpediente($input: UpdateDigitalExpedienteInput!) {
    updateDigitalExpediente(updateDigitalExpediente: $input) {
        id
        entityCode
        year
        documentType
        documentNumber
        filePath
      }
  }
`;

export const REMOVE_DeleteDigitalExpediente = gql`
  mutation deleteDigitalExpediente($ids: [String!]!) {
    deleteDigitalExpediente(id: $ids)
  }
`;
