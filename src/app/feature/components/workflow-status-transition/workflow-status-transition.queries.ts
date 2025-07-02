import { gql } from 'apollo-angular';

export const GET_ALL_WORKFLOW_STATUS_TRANSITIONS = gql`
  query findAllPaginatedWorkflowStatusTransitions($page: PaginateDTO!) {
    findAllPaginatedWorkflowStatusTransitions(paginationDto: $page) {
      count
      items {
        id
        initialWorkflowStatus {
          id
          name
        }
        finalWorkflowStatus {
          id
          name
        }
        techLowTypes {
          id
          name
        }
        legalPersons {
          id
          registryCode
          name
        }
      }
    }
  }
`;

export const CREATE_WORKFLOW_STATUS_TRANSITION = gql`
  mutation createWorkflowStatusTransition(
    $input: CreateWorkflowStatusTransitionInput!
  ) {
    createWorkflowStatusTransition(createWorkflowStatusTransitionInput: $input)
  }
`;

export const CREATE_WFS_TRANSITION = gql`
  mutation createWFSTransition($input: CreateWorkflowStatusTransitionInput!) {
    createWFSTransition(createWorkflowStatusTransitionInput: $input) {
      success
      createdCount
      skippedCount
      existingTechLowTypeIds
      message
    }
  }
`;

export const UPDATE_WORKFLOW_STATUS_TRANSITION = gql`
  mutation updateWorkflowStatusTransition(
    $input: UpdateWorkflowStatusTransitionInput!
  ) {
    updateWorkflowStatusTransition(updateWorkflowStatusTransitionInput: $input)
  }
`;

export const DELETE_WORKFLOW_STATUS_TRANSITIONS = gql`
  mutation deleteWorkflowStatusTransitions($ids: [String!]!) {
    deleteWorkflowStatusTransitions(ids: $ids)
  }
`;
