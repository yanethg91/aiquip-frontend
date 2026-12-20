import { gql } from 'apollo-angular';

export const GET_ALL_ReportConfig = gql`
  query reportConfigs($page: PaginateDTO!) {
    reportConfigs(paginationDto: $page) {
      count
      items {
        id
        entityCode
        reportName
        reportType
        isActive
      }
    }
  }
`;

export const CREATE_CreateReportConfig = gql`
  mutation createReportConfig($input: CreateReportConfigInput!) {
    createReportConfig(createReportConfig: $input) {
        id
        entityCode
        reportName
        reportType
        isActive
      }
  }
`;

export const UPDATE_UpdateReportConfig = gql`
  mutation updateReportConfig($input: UpdateReportConfigInput!) {
    updateReportConfig(updateReportConfig: $input) {
        id
        entityCode
        reportName
        reportType
        isActive
      }
  }
`;

export const REMOVE_DeleteReportConfig = gql`
  mutation deleteReportConfig($ids: [String!]!) {
    deleteReportConfig(id: $ids)
  }
`;
