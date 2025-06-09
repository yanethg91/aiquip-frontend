import { gql } from 'apollo-angular';

export const GET_ALL_REQUEST_FOR_DOWNGRADE_STATES = gql`
  query getRequestForDowngradeState($page: PaginateDTO!) {
    getRequestForDowngradeState(paginationDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;

export const GET_ONE_REQUEST_FOR_DOWNGRADE_STATE = gql`
  query findRequestForDowngradeStateById($id: String!) {
    findRequestForDowngradeStateById(id: $id) {
      id
      state {
        typeId
        name
      }
    }
  }
`;

export const GET_REQUEST_FOR_DOWNGRADE_STATE_BY_NAME = gql`
  query findOneByTechLowName($name: String!) {
    findOneByTechLowName(name: $name) {
      id
      downgradeType {
        typeId
        name
      }
    }
  }
`;
