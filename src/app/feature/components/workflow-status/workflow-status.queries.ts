import { gql } from 'apollo-angular';

export const GET_ALL_WORKFLOW_STATUS = gql`
  query findAllPaginatedWorkflowStatus($page: PaginateDTO!) {
    findAllPaginatedWorkflowStatus(paginationDto: $page) {
      count
      items {
        id
        name
        typeId
      }
    }
  }
`;

export const CREATE_WORKFLOW_STATUS = gql`
  mutation createWorkflowStatus($input: CreateWorkflowStatusInput!) {
    createWorkflowStatus(createWorkflowStatusInput: $input)
  }
`;

export const UPDATE_WORKFLOW_STATUS = gql`
  mutation updateWorkflowStatus($input: UpdateWorkflowStatusInput!) {
    updateWorkflowStatus(updateWorkflowStatusInput: $input)
  }
`;

export const DELETE_WORKFLOW_STATUS = gql`
  mutation removeWorkflowStatus($ids: [String!]!) {
    removeWorkflowStatus(ids: $ids)
  }
`;

export const GET_WORKFLOW_STATUS_BY_TYPE_ID = gql`
  query findOneByTypeid($typeId: Float!) {
    findOneWorkflowStatusByTypeId(typeId: $typeId) {
      id
      name
      typeId
    }
  }
`;
