import {
  Component,
  ElementRef,
  inject,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { firstValueFrom, lastValueFrom, Subject, takeUntil } from 'rxjs';
import { UploadService } from './upload.service';

@Component({
  selector: 'ai-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss'],
})
export class UploadComponent implements OnInit, OnDestroy {
  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef;

  @Input() showText: boolean = true;
  @Input() multiple: boolean = false;
  @Input() allowedFormats: string[] = ['image/jpeg', 'image/png'];

  uploadService: UploadService = inject(UploadService);
  allowUpload = true;
  files: File[] = [];

  unSubscribe: Subject<void> = new Subject<void>();

  ngOnInit(): void {
    this.uploadService
      .getCleanSub()
      .pipe(takeUntil(this.unSubscribe))
      .subscribe((element) => {
        if (element) {
          this.files = [];
          this.allowUpload = true;
          this.uploadService.setNextClean(false);
        }
      });
  }

  ngOnDestroy(): void {
    this.unSubscribe.next();
    this.unSubscribe.complete();
  }

  handleChange(event: any) {
    const filesUpload = event.target.files as File[];
    this.files.push(...filesUpload);
    this.handleSubChange();
    if (!this.multiple) {
      this.allowUpload = false;
    }
  }

  handleRemovesFile(fileToRemove: string) {
    this.files = this.files.filter((element) => element.name !== fileToRemove);
    this.handleSubChange();
    if (!this.multiple) {
      this.allowUpload = true;
    }
  }

  handleSubChange() {
    this.uploadService.setNextFileSub(this.files);
  }

  getIcon(type: string) {
    const splitText = type.split('/')[0];
    const dictionary: any = {};
    dictionary['application'] = 'insert_drive_file';
    dictionary['image'] = 'image';
    return dictionary[splitText];
  }

  getFiles() {
    return this.files;
  }

  async uploadMultipleFiles() {
    const uploadPromise: any[] = [];
    for (const file of this.getFiles()) {
      uploadPromise.push(firstValueFrom(this.uploadService.uploadFile(file)));
    }
    return (await Promise.all(uploadPromise)).map((data) => data.id);
  }

  async uploadOneFile() {
    return (
      await lastValueFrom(this.uploadService.uploadFile(this.getFiles()[0]))
    ).id;
  }
}
