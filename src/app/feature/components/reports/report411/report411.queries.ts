import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENTS_BY_EQUIPMENT_TYPE = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        noInventary
        tuition
        sNumber
        manofactureYear
        initialValue

        province {
          name
        }

        classifier {
          equipmentType {
            code
            name
            initials
          }

          brand {
            name
          }

          model {
            name
          }

          country {
            name
            code
          }
        }

        legalPerson {
          name
        }
      }
    }
  }
`;

export const GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS = gql`
  query findAllEquipmentsByLegalPerson(
    $page: PaginateDTO!
    $ids: [String!]!
    $includeChilds: Boolean!
  ) {
    findAllEquipmentsByLegalPerson(
      paginationDto: $page
      legalPersonIds: $ids
      includeChilds: $includeChilds
    ) {
      count
      items {
        noInventary
        tuition
        sNumber
        manofactureYear
        initialValue
        fundamental
        uomPF {
          name
        }
        province {
          name
        }
        classifier {
          equipmentType {
            code
            name
            initials
          }
          brand {
            name
          }
          model {
            name
          }
          country {
            name
            code
          }
        }
        legalPerson {
          name
        }
      }
    }
  }
`;
