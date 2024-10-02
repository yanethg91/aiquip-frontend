import { gql } from 'apollo-angular';
export const GET_ALL_EQUIPMENTS_BY_EQUIPMENT_TYPE = gql`
  query getEquipmentsByEquipmentType($ids: [String!]!) {
    getEquipmentsByEquipmentType(legalPersonIds: $ids) {
      noInventary
      tuition
      sNumber
      manofactureYear
      initialValue

      classifier {
        code
        equipmentType {
          code
          name
          initials
        }

        brand {
          name
        }

        model {
          name
        }

        country {
          name
          code
        }
      }

      currentSituation {
        name
      }

      technicalState {
        name
      }

      legalPerson {
        name
        registryCode
      }
    }
  }
`;

export const GET_LEGAL_PEOPLE_NAMES_BY_IDS = gql`
  query getManyLegalPeopleNames($ids: [String!]!) {
    getManyLegalPeopleNames(ids: $ids)
  }
`;
