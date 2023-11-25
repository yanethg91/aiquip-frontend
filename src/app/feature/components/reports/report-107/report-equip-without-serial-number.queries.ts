import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENT = gql`
  query getEquipment($page: PaginateDTO!) {
    getEquipment(paginationDto: $page) {
      count
      items {
        id
        noInventary
        vin
        tuition
        sNumber
        fundamental
        uomPF {
          id
          name
        } # relacion con uom
        manofactureYear
        startUp
        adqValue
        weigth
        uomW {
          id
          name
        } # relacion con uom
        useLife
        price
        weigthG
        uomWG {
          id
          name
        }
        observation
        sNumberE
        brandModelE
        power
        powerUom {
          id
          name
        } # relacion con uom
        extent
        rin
        quantityT
        voltage
        amperage
        quantityB
        classifier {
          id
          code
        } # Equipment classifer
        currentSituation {
          id
          name
        } # Current situation
        technicalState {
          id
          name
        } # technical state
        #        province {
        #          id
        #          name
        #        } # province
        legalPerson {
          id
          name
          initials
        } # legal person
      }
    }
  }
`;
