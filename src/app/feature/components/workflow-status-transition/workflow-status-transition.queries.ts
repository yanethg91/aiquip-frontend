import { gql } from 'apollo-angular';

export const GET_ALL_WORKFLOW_STATUS_TRANSITIONS = gql`
  query findAllPaginatedWorkflowStatusTransitions($page: PaginateDTO!) {
    findAllPaginatedWorkflowStatusTransitions(paginationDto: $page) {
      count
      items {
        id
        techDischarge
        transfExtStructure
        transfAnotherOsde
        transfStructureSameOsde
        transfUebSameStructure
        initialWorkflowStatus {
          name
        }
        finalWorkflowStatus {
          name
        }
      }
    }
  }
`;
