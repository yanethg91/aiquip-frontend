import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT_GROUPS = gql`
  query getAllEquipmentGroup($page: PaginateDTO!) {
    getEquipmentGroup(paginationDto: $page) {
      count
      items {
        id
        code
        name
        initials
      }
    }
  }
`;

export const CREATE_EQUIPMENT_GROUPS = gql`
  mutation createEquipmentGroup($input: CreateEquipmentGroupInput!) {
    createEquipmentGroup(createEquipmentGroup: $input) {
      id
      code
      name
      initials
    }
  }
`;

export const UPDATE_EQUIPMENT_GROUPS = gql`
  mutation updateEquipmentGroup($input: UpdateEquipmentGroupInput!) {
    updateEquipmentGroup(updateEquipmentGroup: $input) {
      id
      code
      name
      initials
    }
  }
`;

export const REMOVE_EQUIPMENT_GROUPS = gql`
  mutation removeEquipmentGroup($ids: [String!]!) {
    removeEquipmentGroup(ids: $ids)
  }
`;
