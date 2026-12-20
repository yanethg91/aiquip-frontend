import { gql } from 'apollo-angular';

export const GET_ALL_IndicatorDashboard = gql`
  query indicatorDashboards($page: PaginateDTO!) {
    indicatorDashboards(paginationDto: $page) {
      count
      items {
        id
        entityCode
        indicatorName
        value
        target
        year
      }
    }
  }
`;

export const CREATE_CreateIndicatorDashboard = gql`
  mutation createIndicatorDashboard($input: CreateIndicatorDashboardInput!) {
    createIndicatorDashboard(createIndicatorDashboard: $input) {
        id
        entityCode
        indicatorName
        value
        target
        year
      }
  }
`;

export const UPDATE_UpdateIndicatorDashboard = gql`
  mutation updateIndicatorDashboard($input: UpdateIndicatorDashboardInput!) {
    updateIndicatorDashboard(updateIndicatorDashboard: $input) {
        id
        entityCode
        indicatorName
        value
        target
        year
      }
  }
`;

export const REMOVE_DeleteIndicatorDashboard = gql`
  mutation deleteIndicatorDashboard($ids: [String!]!) {
    deleteIndicatorDashboard(id: $ids)
  }
`;
