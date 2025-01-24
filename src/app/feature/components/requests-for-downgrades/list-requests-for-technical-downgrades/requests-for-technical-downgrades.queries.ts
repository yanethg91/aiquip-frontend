import { gql } from 'apollo-angular';

export const GET_ALL_REQUESTS_FOR_TECHNICAL_DOWNGRADES = gql`
  query getRequestsForTechnicalDowngrades($page: PaginateDTO!) {
    getRequestsForTechnicalDowngrades(paginationDto: $page) {
      count
      items {
        id
        requestDate
        approvalDate
        description
        techParams
        otherBasicParams
        attBasicParams
        madeBy
        approvedBy
        repairsNumber
        stoppageDate
        estimatedRepairCost
        techEvaluation
        commissionConclusions
        destination
        commissionPresident
        commissionPresidentDate
        generalDirector
        generalDirectorDate
        economicDirector
        economicDirectorDate
        equipmentDirector
        equipmentDirectorDate
        reparationEntityDirector
        reparationEntityDirectorDate
        state {
          id
          name
        }
        equipment {
          id
          noInventary
          province {
            id
            name
          }
          legalPerson {
            id
            name
            registryCode
          }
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
    }
  }
`;

export const DELETE_REQUEST_FOR_TECHNICAL_DOWNGRADE = gql`
  mutation removeRequestsForTechnicalDowngrades($ids: [String!]!) {
    removeRequestsForTechnicalDowngrades(ids: $ids)
  }
`;
