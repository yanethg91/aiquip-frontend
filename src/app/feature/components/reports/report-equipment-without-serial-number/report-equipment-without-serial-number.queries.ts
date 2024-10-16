import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        classifier {
          code
          equipmentType {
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
      includeChilds: $includeChilds
    ) {
      count
      items {
        classifier {
          code
          equipmentType {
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
  }
`;
