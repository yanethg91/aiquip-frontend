import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT_WITH_REPEATED_INVENTORY_NUMBER = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        legalPerson {
          name
        }
        noInventary
      }
    }
  }
`;
