import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        noInventary
        sNumber
        brandModelE
        # Equipment classifer
        currentSituation {
          id
          name
        } # Current situation
        technicalState {
          id
          name
        } # technical state
        legalPerson {
          id
          name
          initials
        } # legal person
        classifier {
          country {
            name
          }
          brand {
            name
          }
          equipmentType {
            name
          }
          code
        }
      }
    }
  }
`;
