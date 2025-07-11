import { gql } from 'apollo-angular';

export const GET_ALL_TRANSFER_REQUESTS_BY_LEGAL_PERSON_IDS = gql`
  query findAllTransferDischargeRequests(
    $page: PaginateDTO!
    $requestType: String!
    $legalPersonIds: [String!]!
    $includeChildren: Boolean!
  ) {
    findAllTransferDischargeRequests(
      paginationDto: $page
      requestType: $requestType
      legalPersonIds: $legalPersonIds
      includeChildren: $includeChildren
    ) {
      count
      items {
        id
        state {
          name
        }
        requestDate
        equipment {
          noInventary
          technicalState {
            initials
          }
        }
        issuingLegalPerson {
          name
        }
      }
    }
  }
`;

export const GET_ALL_DISCHARGE_REQUESTS_BY_LEGAL_PERSON_IDS = gql`
  query findAllTransferDischargeRequests(
    $page: PaginateDTO!
    $requestType: String!
    $legalPersonIds: [String!]!
    $includeChildren: Boolean!
  ) {
    findAllTransferDischargeRequests(
      paginationDto: $page
      requestType: $requestType
      legalPersonIds: $legalPersonIds
      includeChildren: $includeChildren
    ) {
      count
      items {
        id
        state {
          name
        }
        requestDate
        equipment {
          noInventary
          technicalState {
            initials
          }
        }
        issuingLegalPerson {
          name
        }
      }
    }
  }
`;
