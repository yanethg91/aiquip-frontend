import { gql } from 'apollo-angular';

export const CREATE_DEPRECIATION = gql`
  mutation createDepreciation($input: CreateDepreciationInput!) {
    createDepreciation(createDepreciation: $input) {
      initialValue
      bookValue
      rateDepreciation
      accumulatedDepreciation
      residualValue
      equipment {
        id
        initialValue
      }
    }
  }
`;
