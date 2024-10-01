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

export const GET_LEGAL_PEOPLE_NAMES_BY_IDS = gql`
  query getManyLegalPeopleNames($ids: [String!]!) {
    getManyLegalPeopleNames(ids: $ids)
  }
`;
