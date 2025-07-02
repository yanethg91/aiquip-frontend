import { gql } from 'apollo-angular';

export const GET_ALL_REQUESTS_FOR_TRANSFERS_DOWNGRADES = gql`
  query getRequestsForTransfersDowngrades($page: PaginateDTO!) {
    getRequestsForTransfersDowngrades(paginationDto: $page) {
      count
      items {
        id
        requestNumber
        requestDate
        saleValue
        replacement
        capRepair
        applicantDirectorRol
        applicantContRol
        interestedDirectorRol
        interestedContRol
        reason
        issuingLegalPerson {
          id
          name
          registryCode
        }
        receivingLegalPerson {
          id
          name
          registryCode
        }
        province {
          id
          name
        }
        downgradeType {
          id
          name
        }
        state {
          id
          name
        }
        equipment {
          id
          noInventary
          tuition
          sNumber
          classifier {
            equipmentType {
              id
              name
            }
            brand {
              id
              name
            }
            model {
              id
              name
            }
          }
          province {
            id
            name
          }
          technicalState {
            id
            name
          }
          depreciation {
            bookValue
            rateDepreciation
            accumulatedDepreciation
            residualValue
          }
        }
      }
    }
  }
`;

export const CREATE_REQUEST_FOR_TRANSFER_DOWNGRADE = gql`
  mutation createRequestForTransferDowngrade(
    $input: CreateRequestsForTransfersDowngradesInput!
  ) {
    createRequestForTransferDowngrade(
      createRequestForTransferDowngradeInput: $input
    ) {
      id
    }
  }
`;

export const DELETE_REQUEST_FOR_TRANSFER_DOWNGRADE = gql`
  mutation removeRequestsForTransfersDowngrades($ids: [String!]!) {
    removeRequestsForTransfersDowngrades(ids: $ids)
  }
`;

export const APPROVE_REQUEST_FOR_TRANSFER_DOWNGRADES = gql`
  mutation approveRequestForTransfersDowngrades(
    $requestForTransfersDowngrades: ApproveRequestForTransfersDowngradesInput!
  ) {
    approveTransfersRequestForTransfersDowngrades(
      requestForTransfersDowngrades: $requestForTransfersDowngrades
    )
  }
`;

export const DENY_REQUEST_FOR_TRANSFER_DOWNGRADES = gql`
  mutation denyRequestForTransferDowngrades(
    $requestForTransfersDowngrades: DenyRequestForTransfersDowngradesInput!
  ) {
    denyRequestForTransferDowngrades(
      requestForTransfersDowngrades: $requestForTransfersDowngrades
    )
  }
`;
