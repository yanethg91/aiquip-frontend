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
          noInventary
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

export const GET_ALL_DEPRECIATIONS_BY_LEGAL_PERSON = gql`
  query getDepreciationByLegalPersonIds(
    $page: PaginateDTO!
    $legalPersonIds: [String!]!
    $includeChilds: Boolean!
  ) {
    getDepreciationByLegalPersonIds(
      paginationDto: $page
      legalPersonIds: $legalPersonIds
      includeChildrens: $includeChilds
    ) {
      count
      items {
        initialValue
        bookValue
        rateDepreciation
        accumulatedDepreciation
        residualValue
        equipment {
          noInventary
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
