import { gql } from 'apollo-angular';

export const GET_ALL_Mtp10 = gql`
  query mtp10Warnings($page: PaginateDTO!) {
    mtp10Warnings(paginationDto: $page) {
      count
      items {
        id
      }
    }
  }
`;
export const CREATE_Mtp10 = gql`
  mutation createMtp10($input: CreateMtp10Input!) {
    createMtp10(input: $input) {
      id
    }
  }
`;
export const UPDATE_Mtp10 = gql`
  mutation updateMtp10($input: UpdateMtp10Input!) {
    updateMtp10(input: $input) {
      id
    }
  }
`;
export const REMOVE_Mtp10 = gql`
  mutation deleteMtp10($ids: [ID!]!) {
    deleteMtp10(id: $ids)
  }
`;

/** RF-MNT-12/13: contexto RG del aviso (RG previas + acumulado + 30 dias). */
export const GET_MTP10_RG_CONTEXT = gql`
  query mtp10RgContext($mtp10Id: ID!) {
    mtp10RgContext(mtp10Id: $mtp10Id) {
      mtp10Id
      sigla
      rgAcumuladoSemestre
      fechaUltimaRG
      diasAntelacion
      validacion30Dias
      mensajeValidacion
      rgPrevias {
        id
        sigla
        fecha
        descripcion
      }
    }
  }
`;
