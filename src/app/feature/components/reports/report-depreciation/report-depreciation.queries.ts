import { gql } from 'apollo-angular';

export const GET_ALL_DEPRECIATION = gql`
  query getDepreciation($page: PaginateDTO!) {
    getDepreciation(paginationDto: $page) {
      count
      items {
        initialValue
        bookValue
        rateDepreciation
        accumulatedDepreciation
        residualValue
        equipment {
          sNumber
          classifier {
            brand {
              name
            }
            model {
              name
            }
            equipmentType {
              name
            }
          }
        }
      }
    }
  }
`;
