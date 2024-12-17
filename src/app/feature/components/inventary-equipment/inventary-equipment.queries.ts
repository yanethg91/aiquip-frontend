import { gql } from 'apollo-angular';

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
        depreciation {
          bookValue
          rateDepreciation
          accumulatedDepreciation
          residualValue
        }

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
            id
            name
          }

          model {
            id
            name
            code
          }

          equipmentType {
            id
            name
            code
          }

          country {
            id
            name
            code
            codeIsoAlpha3
          }

          machineryType {
            id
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
          id
          initials
          name
          address
          titular
        }
        unsubscribeTech
      }
    }
  }
`;

export const FIND_ALL_FOR_PRINT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      items {
        noInventary
        tuition

        classifier {
          code

          equipmentType {
            name
            initials
          }

          brand {
            name
          }

          model {
            name
          }
        }

        sNumber

        currentSituation {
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

export const FIND_EQUIPMENT_BY_ID = gql`
  query getEquipmentById($id: ID!) {
    getEquipmentById(id: $id) {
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
          id
          name
        }

        model {
          id
          name
          code
        }

        equipmentType {
          id
          name
          code
        }

        country {
          id
          name
          code
          codeIsoAlpha3
        }

        machineryType {
          id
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
        id
        initials
        name
        address
        titular
      }
    }
  }
`;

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

//UnsubscribeTechMutations:
export const UNSUBSCRIBE_TECH_CREATE = gql`
  mutation CreateUnsubscribeTech($input: CreateUnsubscribeTechInput!) {
    createpdateUnsubscribeTech(input: $input) {
      requestDate
      approvalDate
      description
      technicalParametersBaseEquipment
      baseParametersOther
      baseParametersAttachment
      madeBy
      approvedBy
      updatedDate
      amountMade
      stoppageDate
      repairCost
      technicalEvaluation
      economicEvaluation
      commissionConclusions
      destination
      commissionPresident
      presidentDate
      companyDirector
      directorDate
      financialChief
      financialChiefDate
      teamManager
      teamManagerDate
      reparationEntityDirector
      reparationEntityDirectorDate
    }
  }
`;

export const UNSUBSCRIBE_TECH_UPDATE = gql`
  mutation UpdateUnsubscribeTech($input: UpdateUnsubscribeTechInput!) {
    updateUnsubscribeTech(input: $input) {
      id
      requestDate
      approvalDate
      description
      technicalParametersBaseEquipment
      baseParametersOther
      baseParametersAttachment
      madeBy
      approvedBy
      updatedDate
      amountMade
      stoppageDate
      repairCost
      technicalEvaluation
      economicEvaluation
      commissionConclusions
      destination
      commissionPresident
      presidentDate
      companyDirector
      directorDate
      financialChief
      financialChiefDate
      teamManager
      teamManagerDate
      reparationEntityDirector
      reparationEntityDirectorDate
    }
  }
`;
