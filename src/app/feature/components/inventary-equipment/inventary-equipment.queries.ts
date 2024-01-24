import { gql } from 'apollo-angular';

export const FIND_ALL_PAGINATION_EQUIPMENT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        id
        noInventary
        sNumber
        tuition
        classifier {
          id
          code
          country {
            id
            name
          }
        }
        original
        vin
        tuition
        sNumber
        fundamental
        uomPF {
          id
          name
          description
          uomSystem {
            id
            name
            initials
          }
        }
        manofactureYear
        startUp
        adqValue
        weigth
        uomW {
          id
          name
          description
          uomSystem {
            id
            name
            initials
          }
        }
        useLife
        price
        weigthG
        uomWG {
          id
          name
          description
          uomSystem {
            id
            name
            initials
          }
        }
        observation
        sNumberE
        brandModelE
        power
        powerUom {
          id
          name
          description
          uomSystem {
            id
            name
            initials
          }
        }
        extent
        rin
        quantityT
        voltage
        amperage
        quantityB
        currentSituation {
          id
          name
          initials
        }
        technicalState {
          name
          initials
        }
        legalPerson {
          id
          initials
          name
        }
        province {
          id
          name
          country {
            id
            name
          }
        }
      }
    }
  }
`;

export const FIND_ONE_BY_ID_EQUIPMENT = gql`
  query findOne($id: String!) {
    findOne(id: $id) {
      id
      noInventary
      sNumber
      tuition
      classifier {
        id
        code
        country {
          id
          name
        }
      }
      original
      vin
      tuition
      sNumber
      fundamental
      uomPF {
        id
        name
        description
        uomSystem {
          id
          name
          initials
        }
      }
      manofactureYear
      startUp
      adqValue
      weigth
      uomW {
        id
        name
        description
        uomSystem {
          id
          name
          initials
        }
      }
      useLife
      price
      weigthG
      uomWG {
        id
        name
        description
        uomSystem {
          id
          name
          initials
        }
      }
      observation
      sNumberE
      brandModelE
      power
      powerUom {
        id
        name
        description
        uomSystem {
          id
          name
          initials
        }
      }
      extent
      rin
      quantityT
      voltage
      amperage
      quantityB
      currentSituation {
        id
        name
        initials
      }
      technicalState {
        name
        initials
      }
      legalPerson {
        id
        initials
        name
      }
      province {
        id
        name
        country {
          id
          name
        }
      }
    }
  }
`;

export const CREATE_EQUIPMENT = gql`
  mutation createEquipment($input: CreateEquipmentInput!) {
    createEquipment(createEquipment: $input) {
      id
    }
  }
`;

export const UPDATE_EQUIPMENT = gql`
  mutation updateEquipment($input: UpdateEquipmentInput!) {
    updateEquipment(updateEquipment: $input) {
      id
    }
  }
`;

export const REMOVE_EQUIPMENT = gql`
  mutation removeEquipment($ids: [String!]!) {
    removeEquipment(ids: $ids)
  }
`;
