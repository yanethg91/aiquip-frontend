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
