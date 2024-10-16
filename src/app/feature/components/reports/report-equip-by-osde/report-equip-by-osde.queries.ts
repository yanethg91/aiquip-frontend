import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        noInventary
        classifier {
          code
          equipmentType {
            name
            initials
          }
        }
        currentSituation {
          name
        }
        technicalState {
          name
          initials
        }
        legalPerson {
          id
          name
        }
      }
    }
  }
`;

export const GET_LEGAL_PERSONS_EQUIPMENTS_COUNT = gql`
  query legalPersonsWithEquipmentCount(
    $legalPersonIds: [String!]!
    $includeChilds: Boolean!
  ) {
    legalPersonsWithEquipmentCount(
      ids: $legalPersonIds
      includeChilds: $includeChilds
    ) {
      id
      name
      equipmentCount
      parentName
    }
  }
`;
