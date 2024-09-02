import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENTS_BY_EQUIPMENT_TYPE = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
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
  }
`;
