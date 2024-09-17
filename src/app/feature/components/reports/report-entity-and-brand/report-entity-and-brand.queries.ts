import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT = gql`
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
        }
        legalPerson {
          name
          registryCode
        }
      }
    }
  }
`;
