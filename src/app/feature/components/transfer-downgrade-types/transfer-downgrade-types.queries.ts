import { gql } from 'apollo-angular';

export const GET_ALL_TRANSFER_DOWNGRADE_TYPES = gql`
  query getTransferDowngradeType($page: PaginateDTO!) {
    getTransferDowngradeType(paginationDto: $page) {
      count
      items {
        id
        name
      }
    }
  }
`;

export const GET_ONE_TRANSFER_DOWNGRADE_TYPE = gql`
  query findTransferDowngradeTypeById($id: String!) {
    findTransferDowngradeTypeById(id: $id) {
      id
      name
    }
  }
`;

export const GET_TRANSFER_DOWNGRADE_TYPE_BY_NAME = gql`
  query findTransferDowngradeTypeByName($name: String!) {
    findTransferDowngradeTypeByName(name: $name) {
      id
      name
    }
  }
`;

export const GET_REQUEST_FOR_DOWNGRADE_STATE_BY_NAME = gql`
  query findOneByTechLowName($name: String!) {
    findOneByTechLowName(name: $name) {
      id
      typeId
      name
    }
  }
`;

export const GET_LEGAL_PERSON_PARENT_BY_ID = gql`
  query findLegalPersonOrganismParent($legalPersonId: String!) {
    findLegalPersonOrganismParent(legalPersonId: $legalPersonId) {
      id
      name
    }
  }
`;

export const CHECK_NACION_DIRECT_CHILD_BY_ID = gql`
  query checkDirectChildNacionById($id: String!) {
    checkDirectChildNacionById(id: $id)
  }
`;

export const FIND_WORKFLOW_STATUS_BY_TYPE_ID = gql`
  query findOneWorkflowStatusByTypeId($typeId: Int!) {
    findOneWorkflowStatusByTypeId(typeId: $typeId) {
      id
      name
      typeId
    }
  }
`;

export const GET_TECH_LOW_TYPE_BY_TYPE_ID = gql`
  query findOneTechLowTypeByTypeId($typeId: Int!) {
    findOneTechLowTypeByTypeId(typeId: $typeId) {
      id
      name
      typeId
    }
  }
`;
