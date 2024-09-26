import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT_REPORT415 = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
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
  }
`;
