import { gql } from 'apollo-angular';

export const FIND_ALL_PAGINATION_EQUIMENT_CLASSIFIER = gql`
  query getEquipmentCLassifier($page: PaginateDTO!) {
    getEquipmentCLassifier(paginationDto: $page) {
      count
      items {
        id
        code
        country {
          id
          name
          code
        }
        brand {
          id
          name
        }
        model {
          id
          name
          code
          brand
        }
        equipmentType {
          id
          name
          initials
          code
          equipmentGroup
        }
        machinaryType {
          id
          name
        }
      }
    }
  }
`;

export const FIND_ONE_BY_ID_EQUIPMENT_CLASSIFIER = gql`
  query findOne($id: String!) {
    findOne(id: $id) {
      id
      code
      country {
        id
        name
        code
      }
      brand {
        id
        name
      }
      model {
        id
        name
        code
        brand
      }
      equipmentType {
        id
        name
        initials
        code
        equipmentGroup
      }
      machinaryType {
        id
        name
      }
    }
  }
`;

export const CREATE_EQUIPMENT_CLASSIFIER = gql`
  mutation createDocMincon($input: CreateDocMinconInput!) {
    createDocMincon(createDocMincon: $input) {
      id
    }
  }
`;

export const UPDATE_EQUIPMENT_CLASSIFIER = gql`
  mutation updateDocMincon($input: UpdateDocMinconInput!) {
    updateDocMincon(updateDocMincon: $input) {
      id
    }
  }
`;

export const REMOVE_EQUIPMENT_CLASSIFIER = gql`
  mutation removeDocMincon($ids: [String!]!) {
    removeDocMincon(ids: $ids)
  }
`;
