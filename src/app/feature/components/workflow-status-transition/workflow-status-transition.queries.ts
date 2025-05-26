import { gql } from 'apollo-angular';

export const GET_ALL_WORKFLOW_STATUS_TRANSITIONS = gql`
  query findAllPaginatedWorkflowStatusTransitions($page: PaginateDTO!) {
    findAllPaginatedWorkflowStatusTransitions(paginationDto: $page) {
      count
      items {
        id
        initialWorkflowStatus {
          name
        }
        finalWorkflowStatus {
          name
        }
        techLowTypes {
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
