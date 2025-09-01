import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { BehaviorSubject, map, take } from 'rxjs';
import {
  DOWNLOAD_FILE,
  UPLOAD_FILE,
  UPLOAD_MULTIPLE_FILE,
} from './upload.query';

@Injectable({
  providedIn: 'root',
})
export class UploadService {
  private _fileSub: BehaviorSubject<File[]> = new BehaviorSubject<File[]>([]);
  private _clean: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    false,
  );

  constructor(private apollo: Apollo) {}

  setNextClean(state: boolean) {
    this._clean.next(state);
  }

  getCleanSub() {
    return this._clean;
  }

  setNextFileSub(file: File[]) {
    this._fileSub.next(file);
  }

  getFileSub(): File[] {
    return this._fileSub.value;
  }

  uploadFile(file: File) {
    return this.apollo
      .use('storage')
      .mutate({
        mutation: UPLOAD_FILE,
        variables: {
          file: file,
          bucket: 'aiquip',
        },
        context: {
          useMultipart: true,
        },
      })
      .pipe(
        take(1),
        map((data) => {
          this.setNextClean(true);
          return (
            data.data as {
              uploadFile: any;
            }
          ).uploadFile;
        }),
      );
  }

  uploadMultipleFile(file: File[]) {
    return this.apollo
      .use('storage')
      .mutate({
        mutation: UPLOAD_MULTIPLE_FILE,
        variables: {
          files: file,
          bucket: 'aiquip',
        },
        context: {
          useMultipart: true,
        },
      })
      .pipe(
        take(1),
        map((data) => {
          this.setNextClean(true);
          return (
            data.data as {
              uploadMultipleFile: any;
            }
          ).uploadMultipleFile;
        }),
      );
  }

  downloadFile(id: string) {
    return this.apollo
      .use('storage')
      .watchQuery({
        query: DOWNLOAD_FILE,
        variables: {
          id,
          bucket: 'aiquip',
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getMinioFile: any;
            }
          ).getMinioFile;
        }),
      );
  }
}
