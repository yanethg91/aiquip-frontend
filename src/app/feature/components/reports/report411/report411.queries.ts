import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        tuition
        fundamental
        uomPF {
          name
        }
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
        legalPerson {
          name
        }
      }
    }
  }
`;
