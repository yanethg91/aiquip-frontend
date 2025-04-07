import { gql } from 'apollo-angular';

export const CREATE_DEPRECIATION = gql`
  mutation createDepreciation($input: CreateDepreciationInput!) {
    createDepreciation(createDepreciation: $input)
  }
`;

export const UPDATE_DEPRECIATION = gql`
  mutation updateDepreciation($input: UpdateDepreciationInput!) {
    updateDepreciation(updateDepreciation: $input)
  }
`;

export const FIND_DEPRECIATION_BY_EQUIPMENT_ID = gql`
  query findOneByEquipmentId($input: String!) {
    findOneByEquipmentId(equipmentId: $input) {
      bookValue
      initialValue
      rateDepreciation
      accumulatedDepreciation
      residualValue
      equipmentId
    }
  }
`;
