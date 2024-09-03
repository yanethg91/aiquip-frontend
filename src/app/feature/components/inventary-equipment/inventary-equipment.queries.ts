import { gql } from 'apollo-angular';

export const FIND_ALL_LIST_PAGINATION_EQUIPMENT = gql`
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
          brand {
            name
          }
          model {
            name
          }
          equipmentType {
            name
          }
        }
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
          name
        }
      }
    }
  }
`;

export const FIND_ALL_PAGINATION_EQUIPMENT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        id
        noInventary
        sNumber
        original
        vin
        tuition
        initialValue
        sNumber
        fundamental
        manofactureYear
        startUp
        adqValue
        weigth
        useLife
        price
        weigthG
        observation

        uomPF {
          id
          name
          description
        }

        uomW {
          id
          name
          description
        }

        uomWG {
          id
          name
          description
        }

        currentSituation {
          id
          name
          initials
        }

        technicalState {
          id
          name
          initials
        }

        classifier {
          id
          code

          brand {
            name
          }

          model {
            name
          }

          equipmentType {
            name
          }

          country {
            name
          }

          machineryType {
            name
          }
        }

        province {
          id
          name
        }

        equipmentBattery {
          id
          amperage
          voltage
          amount
        }

        equipmentEngine {
          id
          serialNumber
          brandModel
          power

          engineType {
            id
            name
          }

          uom {
            id
            name
          }
        }

        equipmentWheel {
          id
          rin
          measure
          amount
        }

        legalPerson {
          name
        }
      }
    }
  }
`;

export const FIND_ONE_BY_ID_EQUIPMENT = FIND_ALL_PAGINATION_EQUIPMENT;

export const CREATE_EQUIPMENT = gql`
  mutation createEquipment(
    $input: CreateEquipmentInput!
    $equipmentWheel: [CreateEquipmentWheelInput!]!
    $equipmentBattery: [CreateEquipmentBatteryInput!]!
    $equipmentEngine: [CreateEquipmentEngineInput!]!
  ) {
    createEquipment(
      createEquipment: $input
      equipmentWheel: $equipmentWheel
      equipmentBattery: $equipmentBattery
      equipmentEngine: $equipmentEngine
    ) {
      id
    }
  }
`;

export const UPDATE_EQUIPMENT = gql`
  mutation updateEquipment(
    $input: UpdateEquipmentInput!
    $equipmentWheel: [CreateEquipmentWheelInput!]!
    $equipmentBattery: [CreateEquipmentBatteryInput!]!
    $equipmentEngine: [CreateEquipmentEngineInput!]!
  ) {
    updateEquipment(
      updateEquipment: $input
      equipmentWheel: $equipmentWheel
      equipmentBattery: $equipmentBattery
      equipmentEngine: $equipmentEngine
    ) {
      id
    }
  }
`;

export const REMOVE_EQUIPMENT = gql`
  mutation removeEquipment($ids: [String!]!) {
    removeEquipment(ids: $ids)
  }
`;

export const FIND_DUPLICATE_PAGINATION_EQUIPMENT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
