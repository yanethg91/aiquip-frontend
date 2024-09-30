import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT_WITH_REPEATED_INVENTORY_NUMBER = gql`
  query getEquipmentsWithRepeatedInventoryNumber($ids: [String!]!) {
    getEquipmentsWithRepeatedInventoryNumber(legalPersonIds: $ids) {
      legalPerson {
        name
      }
      noInventary
    }
  }
`;
