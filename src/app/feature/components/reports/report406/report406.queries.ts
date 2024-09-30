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
      }
    }
  }
`;
