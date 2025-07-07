import { gql } from 'apollo-angular';

export const GET_ALL_TRANSFER_DISCHARGE_REQUESTS_BY_LEGAL_PERSON_IDS = gql`
  query findAllTransferDischargeRequests(
    $page: PaginateDTO!
    $legalPersonIds: [String!]!
    $includeChildren: Boolean!
  ) {
    findAllTransferDischargeRequests(
      paginationDto: $page
      legalPersonIds: $legalPersonIds
      includeChildren: $includeChildren
    ) {
      count
      items {
        id
        name
        requestDate
        inventaryNumber
        technicalRequestId
        transferRequestId
        requestType
        state
      }
    }
  }
`;
