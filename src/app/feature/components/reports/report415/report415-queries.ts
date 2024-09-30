import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT_REPORT415 = gql`
  query getEquipmentsReport415($ids: [String!]!) {
    getEquipmentsReport415(legalPersonIds: $ids) {
      classifier {
        brand {
          name
        }
        model {
          name
        }
        country {
          name
        }
        equipmentType {
          name
          code
        }
      }
      technicalState {
        name
      }
      useLife
      fundamental
      manofactureYear
      initialValue
      price
    }
  }
`;
