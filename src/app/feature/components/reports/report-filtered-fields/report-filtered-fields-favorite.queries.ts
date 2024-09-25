import { gql } from 'apollo-angular';

export const FIND_ALL_FAVORITE = gql`
  query findAllFavoriteDto {
    findAllFavoriteDto {
      filterBy
      groupBy
      default
      id
      name
      public
    }
  }
`;

export const CREATE_FAVORITE = gql`
  mutation createFavorite($createFavoriteInput: CreateFavoriteInput!) {
    createFavorite(createFavoriteInput: $createFavoriteInput) {
      id
      default
      public
      filterBy
      groupBy
      name
    }
  }
`;

export const UPDATE_FAVORITE = gql`
  mutation updateFavorite($updateFavoriteInput: UpdateFavoriteInput!) {
    updateFavorite(updateFavoriteInput: $updateFavoriteInput) {
      id
      default
      public
      filterBy
      groupBy
      name
    }
  }
`;

export const DELETE_FAVORITE = gql`
  mutation removeFavorite($id: String!) {
    removeFavorite(id: $id)
  }
`;
