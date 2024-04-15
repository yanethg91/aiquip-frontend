import { gql } from 'apollo-angular';

export const GET_ALL_LOW_COMPONENT_STATES = gql`
  query getAllDowngradeComponentState($page: PaginateDTO!) {
    getDowngradeComponentState(paginationDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;

export const CREATE_LOW_COMPONENT_STATES = gql`
  mutation createDowngradeComponentState(
    $input: CreateDowngradeComponentStateInput!
  ) {
    createDowngradeComponentState(createDowngradeComponentState: $input) {
      id
      name
    }
  }
`;

export const UPDATE_LOW_COMPONENT_STATES = gql`
  mutation updateDowngradeComponentState(
    $input: UpdateDowngradeComponentStateInput!
  ) {
    updateDowngradeComponentState(updateDowngradeComponentState: $input) {
      id
      name
    }
  }
`;

export const REMOVE_LOW_COMPONENT_STATES = gql`
  mutation removeDowngradeComponentState($ids: [String!]!) {
    removeDowngradeComponentState(ids: $ids)
  }
`;
