import { gql } from 'apollo-angular';

export const UPLOAD_FILE = gql`
  mutation uploadFile($file: Upload!, $bucket: String!) {
    uploadFile(uploadFile: $file, bucket: $bucket) {
      id
    }
  }
`;

export const UPLOAD_MULTIPLE_FILE = gql`
  mutation uploadMultipleFile($files: [Upload!]!, $bucket: String!) {
    uploadMultipleFile(uploadFile: $files, bucket: $bucket) {
      id
    }
  }
`;

export const DOWNLOAD_FILE = gql`
  query getMinioFile($id: String!, $bucket: String!) {
    getMinioFile(id: $id, bucket: $bucket) {
      document
    }
  }
`;
