import {
  Component,
  ElementRef,
  inject,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Subject, takeUntil } from 'rxjs';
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
  @Input() allowedFormats: string[] = [
    'image/jpeg',
    'image/png',
    'application/pdf',
  ];

  @Input() initialValue: {
    name: string;
    url: any;
    type: string;
  }[] = [];

  uploadService: UploadService = inject(UploadService);
  allowUpload = true;
  files: File[] = [];
  toShow: {
    name: string;
    url: any;
    type: string;
  }[] = [];

  unSubscribe: Subject<void> = new Subject<void>();

  constructor(private domSanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.toShow = this.initialValue;
    this.uploadService
      .getCleanSub()
      .pipe(takeUntil(this.unSubscribe))
      .subscribe((element) => {
        if (element) {
          this.files = [];
          this.toShow = [];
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

    for (const fil of filesUpload) {
      let url: any = URL.createObjectURL(fil);

      if (fil.type.includes('pdf')) {
        url = this.domSanitizer.bypassSecurityTrustResourceUrl(url as string);
      }

      this.toShow.push({
        name: fil.name,
        type: fil.type,
        url: url,
      });
    }

    this.handleSubChange();
    if (!this.multiple) {
      this.allowUpload = false;
    }
  }

  handleRemovesFile(fileToRemove: string) {
    this.files = this.files.filter((element) => element.name !== fileToRemove);
    this.toShow = this.toShow.filter(
      (element) => element.name !== fileToRemove,
    );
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
}
