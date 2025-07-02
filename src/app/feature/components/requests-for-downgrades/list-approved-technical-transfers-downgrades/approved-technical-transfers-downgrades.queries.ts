import { gql } from 'apollo-angular';

export const FIND_ALL_TRANSFER_TECHNICAL_REQUESTS_BY_LEGAL_PERSON_ID = gql`
  query findAllPaginateLPBranchRequestsTransferTechnicalDowngrades(
    $id: String!
    $requestType: String!
    $page: PaginateDTO!
  ) {
    findAllPaginateLPBranchRequestsTransferTechnicalDowngrades(
      id: $id
      requestType: $requestType
      paginationDto: $page
    ) {
      count
      items {
        id
        equipment {
          noInventary
          province {
            name
          }
        }
        issuingLegalPerson {
          registryCode
          name
        }
        requestDate
        state {
          name
        }
      }
    }
  }
`;

export const FIND_ALL_TECHNICAL_REQUESTS_BY_LEGAL_PERSON_ID = gql`
  query findAllPaginateLPBranchRequestsTransferTechnicalDowngrades(
    $id: String!
    $requestType: String!
    $page: PaginateDTO!
  ) {
    findAllPaginateLPBranchRequestsTransferTechnicalDowngrades(
      id: $id
      requestType: $requestType
      paginationDto: $page
    ) {
      count
      items {
        id
        equipment {
          noInventary
          province {
            name
          }
        }
        issuingLegalPerson {
          registryCode
          name
        }
        requestDate
        state {
          name
        }
      }
    }
  }
`;
