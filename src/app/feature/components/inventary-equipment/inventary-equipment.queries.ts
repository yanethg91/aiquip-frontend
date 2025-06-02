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
        isBlocked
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
          registryCode
        }

        technicalDowngradeRequest {
          id
          requestDate
          approvalDate
          description
          techParams
          otherBasicParams
          attBasicParams
          madeBy {
            id
            name
            position
          }
          approvedBy {
            id
            name
            position
          }
          repairsNumber
          stoppageDate
          estimatedRepairCost
          techEvaluation
          commissionConclusions
          destination
          commissionPresident
          commissionPresidentDate
          generalDirector
          generalDirectorDate
          economicDirector
          economicDirectorDate
          equipmentDirector
          equipmentDirectorDate
          reparationEntityDirector
          reparationEntityDirectorDate
          downgradeType {
            id
            name
          }
          state {
            id
            name
          }
        }

        transferDowngradeRequest {
          id
          requestNumber
          saleValue
          replacement
          capRepair
          reason
          applicantDirectorRol
          applicantContRol
          interestedDirectorRol
          interestedContRol
          requestDate
          issuingLegalPerson {
            id
            name
            registryCode
          }
          receivingLegalPerson {
            id
            name
            registryCode
          }

          downgradeType {
            id
            name
          }

          state {
            id
            name
          }
        }

        depreciation {
          id
          accumulatedDepreciation
          bookValue
          initialValue
          rateDepreciation
          residualValue
        }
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

        technicalDowngradeRequest {
          id
          requestDate
          approvalDate
          description
          techParams
          otherBasicParams
          attBasicParams
          madeBy {
            id
            name
            position
          }
          approvedBy {
            id
            name
            position
          }
          repairsNumber
          stoppageDate
          estimatedRepairCost
          techEvaluation
          commissionConclusions
          destination
          commissionPresident
          commissionPresidentDate
          generalDirector
          generalDirectorDate
          economicDirector
          economicDirectorDate
          equipmentDirector
          equipmentDirectorDate
          reparationEntityDirector
          reparationEntityDirectorDate
          downgradeType {
            id
            name
          }
          state {
            id
            name
          }
        }

        transferDowngradeRequest {
          id
          requestNumber
          requestDate
          saleValue
          replacement
          capRepair
          applicantDirectorRol
          applicantContRol
          interestedDirectorRol
          interestedContRol
          reason
          issuingLegalPerson {
            id
            name
          }
          receivingLegalPerson {
            id
            name
          }
          province {
            id
            name
          }
          downgradeType {
            id
            name
          }
          state {
            id
            name
          }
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

      technicalDowngradeRequest {
        id
        requestDate
        approvalDate
        description
        techParams
        otherBasicParams
        attBasicParams
        madeBy
        approvedBy
        repairsNumber
        stoppageDate
        estimatedRepairCost
        techEvaluation
        commissionConclusions
        destination
        commissionPresident
        commissionPresidentDate
        generalDirector
        generalDirectorDate
        economicDirector
        economicDirectorDate
        equipmentDirector
        equipmentDirectorDate
        reparationEntityDirector
        reparationEntityDirectorDate
        downgradeType {
          id
          name
        }
        state {
          id
          name
        }
      }

      transferDowngradeRequest {
        id
        requestNumber
        requestDate
        saleValue
        replacement
        capRepair
        applicantDirectorRol
        applicantContRol
        interestedDirectorRol
        interestedContRol
        reason
        issuingLegalPerson {
          id
          name
        }
        receivingLegalPerson {
          id
          name
        }
        province {
          id
          name
        }
        downgradeType {
          id
          name
        }
        state {
          id
          name
        }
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

export const UPDATE_REQUEST_FOR_TRANSFER_IN_EQUIPMENT = gql`
  mutation updateRequestForTransferDowngrade(
    $equipmentID: String!
    $downgradeRequestId: String!
  ) {
    updateRequestForTransferDowngrade(
      equipmentID: $equipmentID
      downgradeRequestId: $downgradeRequestId
    ) {
      id
      transferDowngradeRequest {
        id
      }
    }
  }
`;

export const UPDATE_REQUEST_TECHNICAL_IN_EQUIPMENT = gql`
  mutation updateRequestTechnicalDowngrade(
    $equipmentID: String!
    $downgradeRequestId: String!
  ) {
    updateRequestTechnicalDowngrade(
      equipmentID: $equipmentID
      downgradeRequestId: $downgradeRequestId
    ) {
      id
      technicalDowngradeRequest {
        id
      }
    }
  }
`;
