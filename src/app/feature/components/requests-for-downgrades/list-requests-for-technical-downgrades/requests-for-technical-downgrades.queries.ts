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
        madeBy {
          id
          name
          position
        }
        approvedBy {
          id
          name
          position
        }
        repairsNumber
        updatedDate
        stoppageDate
        estimatedRepairCost
        techEvaluation
        economicEvaluation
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
          fundamental
          sNumber
          manofactureYear
          startUp
          initialValue
          price
          tuition
          observation
          province {
            id
            name
          }
          classifier {
            id
            code
            country {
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
            equipmentType {
              id
              name
              initials
            }
          }
          technicalState {
            id
            name
          }
          legalPerson {
            id
            name
            registryCode
          }
          equipmentEngine {
            id
            serialNumber
            brandModel
            power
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

export const APPROVE_REQUEST_FOR_TECHNICAL_DOWNGRADES = gql`
  mutation approveRequestForTechnicalDowngrades(
    $requestForTechnicalDowngrades: ApproveRequestForTechnicalDowngradesInput!
  ) {
    approveRequestForTechnicalDowngrades(
      requestForTechnicalDowngrades: $requestForTechnicalDowngrades
    )
  }
`;

export const DENY_REQUEST_FOR_TECHNICAL_DOWNGRADES = gql`
  mutation denyRequestForTechnicalDowngrades(
    $requestForTechnicalDowngrades: DenyRequestForTechnicalDowngradesInput!
  ) {
    denyRequestForTechnicalDowngrades(
      requestForTechnicalDowngrades: $requestForTechnicalDowngrades
    )
  }
`;
