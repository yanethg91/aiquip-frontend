import { gql } from 'apollo-angular';

export const GET_ALL_EQUIPMENTS_EMPTY_ENGINE_SERIAL_NUMBER = gql`
    query getEquipmentsEmptyEngineSerialNumber() {
      getEquipmentsEmptyEngineSerialNumber {
        noInventary
        id
        equipmentEngine {
          serialNumber
        }
      }
    }
`;
