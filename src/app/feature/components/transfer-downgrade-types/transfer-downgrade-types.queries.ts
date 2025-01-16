import { gql } from 'apollo-angular';

export const GET_ALL_TRANSFER_DOWNGRADE_TYPES = gql`
  query getTransferDowngradeType($page: PaginateDTO!) {
    getTransferDowngradeType(paginationDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;

export const GET_ONE_TRANSFER_DOWNGRADE_TYPE = gql`
  query findTransferDowngradeTypeById($id: String!) {
    findTransferDowngradeTypeById(id: $id) {
      id
      name
    }
  }
`;

export const GET_TRANSFER_DOWNGRADE_TYPE_BY_NAME = gql`
  query findTransferDowngradeTypeByName($name: String!) {
    findTransferDowngradeTypeByName(name: $name) {
      id
      name
    }
  }
`;
