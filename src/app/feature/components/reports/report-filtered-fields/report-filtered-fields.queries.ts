import { gql } from 'apollo-angular';

export const FIND_ALL_EQUIPMENTS = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        legalPerson {
          name
          registryCode
          structure {
            organization {
              legalPerson {
                name
              }
            }
            parent {
              legalPerson {
                name
              }
            }
          }
          municipality {
            name
            province {
              name
              country {
                name
              }
            }
          }
        }
        noInventary
        tuition
        classifier {
          code
          equipmentType {
            name
          }
          brand {
            name
          }
          model {
            name
          }
          machineryType {
            name
          }
        }
        sNumber
        currentSituation {
          name
        }
        equipmentEngine {
          engineType {
            name
          }
          serialNumber
          power
          brandModel
        }
        fundamental
        startUp
        manofactureYear
        technicalState {
          name
        }
        adqValue
        useLife
        vin
        price
        weigth
        weigthG
        uomW {
          name
        }
        uomPF {
          name
        }
        uomWG {
          name
        }
        equipmentWheel {
          rin
          measure
          amount
        }
        equipmentBattery {
          amount
          amperage
          voltage
        }
        depreciation {
          residualValue
        }
      }
    }
  }
`;
