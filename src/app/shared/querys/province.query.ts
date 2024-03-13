import { gql } from 'apollo-angular';

export const FIND_ALL_PAGINATION_PROVINCE = gql`
  query getProvince($page: PaginateDTO!) {
    getProvince(paginationDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;
