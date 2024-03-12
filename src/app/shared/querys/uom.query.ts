import { gql } from 'apollo-angular';

export const FIND_ALL_PAGINATION_UOM = gql`
  query getUom($page: PaginateDTO!) {
    getUom(paginationDto: $page) {
      count
      items {
        id
        name
        symbol
      }
    }
  }
`;
