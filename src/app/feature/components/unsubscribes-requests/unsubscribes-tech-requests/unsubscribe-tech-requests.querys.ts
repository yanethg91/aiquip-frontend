import { gql } from 'apollo-angular';

export const GET_ALL_UNSUBSCRIBE_TECH_REQUESTS = gql`
  query getUnsubscribeTechRequests($page: PaginateDTO!) {
    getUnsubscribeTechRequests(paginationDto: $page) {
      count
      items {
        id
        name
        initials
      }
    }
  }
`;
