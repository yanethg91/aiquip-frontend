import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT_TYPE = gql`
  query getAllEquipmentType($page: PaginateDTO!) {
    getEquipmentType(paginationDto: $page) {
      count
      items {
        id
        name
        initials
        code
        equipmentGroup {
          id
          code
          name
          initials
        }
      }
    }
  }
`;

export const GET_ALL_EQUIPMENT_TYPE_WITHOUT_EQUIP_GROUP = gql`
  query getAllEquipmentType($page: PaginateDTO!) {
    getEquipmentType(paginationDto: $page) {
      count
      items {
        id
        name
        initials
        code
      }
    }
  }
`;

export const CREATE_EQUIP_TYPES = gql`
  mutation createEquipmentType($input: CreateEquipmentTypeInput!) {
    createEquipmentType(createEquipmentType: $input) {
      code
      initials
      name
    }
  }
`;

export const UPDATE_EQUIP_TYPES = gql`
  mutation updateEquipmentType($input: UpdateEquipmentTypeInput!) {
    updateEquipmentType(updateEquipmentType: $input) {
      id
      name
      code
      initials
    }
  }
`;

export const REMOVE_EQUIP_TYPES = gql`
  mutation removeEquipmentType($ids: [String!]!) {
    removeEquipmentType(ids: $ids)
  }
`;

// mutation removeEquipmentType {
//   removeEquipmentType(ids: ["6af4cf6f-481e-4e22-b369-61ae6050fc97"])
// }

export const GET_ALL_EQUIPMENT_GROUP = gql`
  query getAllEquipmentGroup($page: PaginateDTO!) {
    getEquipmentGroup(paginationDto: $page) {
      count
      items {
        id
        code
        name
        initials
      }
    }
  }
`;

// query getAllEquipmentGroup {
//   getEquipmentGroup(paginationDto: {
//     skip: 0,
//     take: -1
//   })  {
//     items {
//       id
//       code
//       name
//       initials
//     }
//   }
// }

// query getAllEquipmentType {
//   getEquipmentType(
//     paginationDto: {
//       skip: 0,
//       take: -1,
//       select: [{
//         alias: "equipmentGroup",
//         key: "equipmentType.equipmentGroup"
//       }]
//     }
//   ) {
//     items {
//       id
//       name
//       initials
//       code
//       equipmentGroup {
//         id
//         code
//         name
//         initials
//       }
//     }
//   }
// }

// mutation createEquipmentType {
//   createEquipmentType(createEquipmentType: {
//     equipmentGroup: "7cdccaac-9946-4e97-ac03-c9722ccd33a0",
//     code: "12",
//     initials: "ZZ",
//     name: "ZA"
//   }) {
//     id
//     name
//     initials
//     code
//   }
// }

// query getAllEquipmentType {
//   getEquipmentType(
//     paginationDto: {
//       skip: 0,
//       take: -1,
//       select: [{
//         alias: "equipmentGroup",
//         key: "equipmentType.equipmentGroup"
//       }]
//     }
//   ) {
//     items {
//       id
//       name
//       initials
//       code
//       equipmentGroup {
//         id
//         code
//         name
//         initials
//       }
//     }
//   }
// }

// mutation updateEquipmentType {
//   updateEquipmentType(updateEquipmentType: {
//     id: "6af4cf6f-481e-4e22-b369-61ae6050fc97",
//     name: "ZAZ"
//   }) {
//     id,
//     name
//   }
// }

// mutation removeEquipmentType {
//   removeEquipmentType(ids: ["6af4cf6f-481e-4e22-b369-61ae6050fc97"])
// }
