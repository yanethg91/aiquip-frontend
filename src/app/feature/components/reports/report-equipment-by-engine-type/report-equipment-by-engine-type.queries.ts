import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENTS_BY_ENGINE_TYPE = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        noInventary
        classifier {
          id
          machineryType {
            name
          }
          brand {
            name
          }
          model {
            name
          }
        }
        legalPerson {
          name
        }
      }
    }
  }
`;

export const GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS = gql`
  query findAllEquipmentsByLegalPerson(
    $page: PaginateDTO!
    $ids: [String!]!
    $includeChilds: Boolean!
  ) {
    findAllEquipmentsByLegalPerson(
      paginationDto: $page
      legalPersonIds: $ids
      includeChildrens: $includeChilds
    ) {
      count
      items {
        noInventary
        classifier {
          id
          machineryType {
            name
          }
          brand {
            name
          }
          model {
            name
          }
        }
        legalPerson {
          name
        }
      }
    }
  }
`;
