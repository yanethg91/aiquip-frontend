import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENTS_EMPTY_ENGINE_SERIAL_NUMBER = gql`
  query {
    getEquipmentsEmptyEngineSerialNumber {
      noInventary
      province {
        country {
          name
        }
      }
      classifier {
        brand {
          name
        }
        model {
          name
        }
        equipmentType {
          code
          name
        }
      }
      technicalState {
        name
      }
      currentSituation {
        name
      }
      legalPerson {
        name
      }
    }
  }
`;

export const GET_ALL_EQUIPMENTS_WITH_EMPTY_ENG_SERIAL_NUMBER = gql`
  query getEquipmentsEmptyEngineSerialNumber(
    $ids: [String!]!
    $includeChilds: Boolean!
  ) {
    getEquipmentsEmptyEngineSerialNumber(
      legalPersonIds: $ids
      includeChildrens: $includeChilds
    ) {
      noInventary
      province {
        country {
          name
        }
      }
      classifier {
        brand {
          name
        }
        model {
          name
        }
        equipmentType {
          code
          name
        }
      }
      technicalState {
        name
      }
      currentSituation {
        name
      }
      legalPerson {
        name
      }
    }
  }
`;
