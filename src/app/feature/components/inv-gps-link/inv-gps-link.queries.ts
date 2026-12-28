import { gql } from 'apollo-angular';

export const GET_ALL_InvGpsLink = gql`
  query invGpsLinkRecords($page: PaginateDTO!) {
    invGpsLinkRecords(paginationDto: $page) {
      count
      items {
        id
        equipmentId
        gpsNumber
        dateFrom
        dateTo
        notes
      }
    }
  }
`;

export const GET_BY_EQUIPMENT_InvGpsLink = gql`
  query invGpsLinksByEquipment($equipmentId: String!) {
    invGpsLinksByEquipment(equipmentId: $equipmentId) {
      id
      equipmentId
      gpsNumber
      dateFrom
      dateTo
      notes
    }
  }
`;

export const GET_ACTIVE_InvGpsLink = gql`
  query invGpsActiveLink($equipmentId: String!) {
    invGpsActiveLink(equipmentId: $equipmentId) {
      id
      equipmentId
      gpsNumber
      dateFrom
      dateTo
      notes
    }
  }
`;

export const CREATE_CreateInvGpsLink = gql`
  mutation createInvGpsLink($input: CreateInvGpsLinkInput!) {
    createInvGpsLink(input: $input) {
      id
      equipmentId
      gpsNumber
      dateFrom
      dateTo
      notes
    }
  }
`;

export const UPDATE_UpdateInvGpsLink = gql`
  mutation updateInvGpsLink($input: UpdateInvGpsLinkInput!) {
    updateInvGpsLink(input: $input) {
      id
      equipmentId
      gpsNumber
      dateFrom
      dateTo
      notes
    }
  }
`;

export const CLOSE_InvGpsLink = gql`
  mutation closeInvGpsLink($id: ID!, $dateTo: String!) {
    closeInvGpsLink(id: $id, dateTo: $dateTo) {
      id
      dateTo
    }
  }
`;

export const REMOVE_DeleteInvGpsLink = gql`
  mutation deleteInvGpsLink($ids: [String!]!) {
    deleteInvGpsLink(id: $ids)
  }
`;
