import { gql } from 'apollo-angular';

export const GET_ALL_REQUESTS_FOR_TRANSFERS_DOWNGRADES = gql`
  query getRequestsForTransfersDowngrades($page: PaginateDTO!) {
    getRequestsForTransfersDowngrades(paginationDto: $page) {
      count
      items {
        id
        requestNumber
        inventaryNumber
        issuingLegalPerson
        receivingLegalPerson
        requestDate
        state
        typeOfTransfer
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
      requestNumber
      inventaryNumber
      issuingLegalPerson
      receivingLegalPerson
      requestDate
      state
      typeOfTransfer
    }
  }
`;
