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
        }
        receivingLegalPerson {
          id
          name
        }
        province {
          id
          name
        }
        typeOfTransfer {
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
