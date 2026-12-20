import { gql } from 'apollo-angular';

export const GET_ALL_Notification = gql`
  query notifications($page: PaginateDTO!) {
    notifications(paginationDto: $page) {
      count
      items {
        id
        title
        message
        type
        userId
        read
      }
    }
  }
`;

export const CREATE_CreateNotification = gql`
  mutation createNotification($input: CreateNotificationInput!) {
    createNotification(createNotification: $input) {
        id
        title
        message
        type
        userId
        read
      }
  }
`;

export const UPDATE_UpdateNotification = gql`
  mutation updateNotification($input: UpdateNotificationInput!) {
    updateNotification(updateNotification: $input) {
        id
        title
        message
        type
        userId
        read
      }
  }
`;

export const REMOVE_DeleteNotification = gql`
  mutation deleteNotification($ids: [String!]!) {
    deleteNotification(id: $ids)
  }
`;
