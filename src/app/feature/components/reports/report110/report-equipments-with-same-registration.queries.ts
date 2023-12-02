import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        tuition
        legalPerson {
          name
        }
      }
    }
  }
`;
export const GET_COUNTRY = gql`
  query getCountry($page: PaginateDTO!) {
    getCountry(paginationDto: $page) {
      
    }
  }
`;
