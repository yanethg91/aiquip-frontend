import { gql } from 'apollo-angular';

export const UPLOAD_FILE = gql`
  mutation uploadFile($file: Upload!) {
    uploadFile(uploadFile: $file) {
      id
    }
  }
`;

export const DOWNLOAD_FILE = gql`
  query getMinioFile($id: String!) {
    getMinioFile(id: $id) {
      document
    }
  }
`;
