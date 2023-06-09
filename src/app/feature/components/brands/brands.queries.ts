import { gql } from 'apollo-angular';

export const GET_ALL_BRAND = gql`
  query getAllBrand($page: PaginateDTO!) {
    getBrand(paginationDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;

// query getAllBrand {
//   getBrand(paginationDto: {
//     skip: 0,
//     take: -1
//   }){
//     items {
//       id,
//       name
//     }
//   }
// }

export const CREATE_BRAND = gql`
  mutation createBrand($input: CreateBrandInput!) {
    createBrand(createBrand: $input) {
      id
      name
    }
  }
`;

export const UPDATE_BRAND = gql`
  mutation updateBrand($input: UpdateBrandInput!) {
    updateBrand(updateBrand: $input) {
      id
      name
    }
  }
`;

export const REMOVE_BRAND = gql`
  mutation deleteBrand($ids: [String!]!) {
    removeBrand(ids: $ids)
  }
`;

// mutation createBrand {
//   createBrand(createBrand: {
//     name: "Kusko Landia Pietra"
//   }){
//     id,
//     name
//   }
// }

// mutation upadteBrand {
//   updateBrand(updateBrand: {
//     id: "8f4a85ca-7242-4a23-a336-f6002c2dd909",
//     name: "Action Game AA"
//   }) {
//     id
//     name
//   }
// }

// query getAllBrand {
//   getBrand(paginationDto: {
//     skip: 0,
//     take: -1
//   }){
//     items {
//       id,
//       name
//     }
//   }
// }

// mutation deleteBrand {
//   removeBrand(ids: ["316960be-d182-4869-8a15-c2cfe8941107"])
// }
