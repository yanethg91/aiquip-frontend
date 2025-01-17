import { gql } from 'apollo-angular';

export const GET_ALL_REQUESTS_FOR_TECHNICAL_DOWNGRADES = gql`
  query getRequestsForTechnicalDowngrades($page: PaginateDTO!) {
    getRequestsForTechnicalDowngrades(paginationDto: $page) {
      count
      items {
        id
        inventaryNumber
        legalPersonCode
        legalPersonName
        province
        requestDate
        state {
          id
          name
        }
        equipment {
          id
        }
      }
    }
  }
`;

export const CREATE_REQUEST_FOR_TECHNICAL_DOWNGRADE = gql`
  mutation createRequestForTechnicalDowngrade(
    $input: CreateRequestsForTechnicalDowngradesInput!
  ) {
    createRequestForTechnicalDowngrade(
      createRequestForTechnicalDowngradeInput: $input
    ) {
      id
      inventaryNumber
      legalPersonCode
      legalPersonName
      province
      requestDate
      state {
        id
        name
      }
      equipment {
        id
      }
    }
  }
`;

export const DELETE_REQUEST_FOR_TECHNICAL_DOWNGRADE = gql`
  mutation removeRequestsForTechnicalDowngrades($ids: [String!]!) {
    removeRequestsForTechnicalDowngrades(ids: $ids)
  }
`;
