import { gql } from 'apollo-angular';

export const GET_ALL_UserRole = gql`
  query userRoles($page: PaginateDTO!) {
    userRoles(paginationDto: $page) {
      count
      items {
        id
        userName
        role
        entityCode
        isActive
      }
    }
  }
`;

export const CREATE_CreateUserRole = gql`
  mutation createUserRole($input: CreateUserRoleInput!) {
    createUserRole(createUserRole: $input) {
        id
        userName
        role
        entityCode
        isActive
      }
  }
`;

export const UPDATE_UpdateUserRole = gql`
  mutation updateUserRole($input: UpdateUserRoleInput!) {
    updateUserRole(updateUserRole: $input) {
        id
        userName
        role
        entityCode
        isActive
      }
  }
`;

export const REMOVE_DeleteUserRole = gql`
  mutation deleteUserRole($ids: [String!]!) {
    deleteUserRole(id: $ids)
  }
`;
