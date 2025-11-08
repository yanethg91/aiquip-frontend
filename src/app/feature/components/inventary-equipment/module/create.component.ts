/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { InventaryEquipmentCreateDto } from '../class/inventary-equipment-create.dto';
import { ModalComponent } from '../class/modal.class';
import { IBatteryData } from '../interface/battery-data.interface';
import { IEngineData } from '../interface/engine-data.interface';
import { IWheelData } from '../interface/wheel-data.interface';
import { MODAL_DEPENDENCIES } from './modal.dependencis';
import { lastValueFrom, take } from 'rxjs';
import { addWarning } from '@angular-devkit/build-angular/src/utils/webpack-diagnostics';
import { IFileInfo } from '@feature/components/inventary-equipment/download-file/file-info.interface';
import { DownloadFileService } from '@feature/components/inventary-equipment/download-file/download-file.service';

@Component({
  selector: 'ai-inventary-equipment-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  standalone: true,
  providers: MODAL_DEPENDENCIES.providers,
  imports: MODAL_DEPENDENCIES.imports,
})
export class CreateComponent
  extends ModalComponent<CreateComponent>
  implements OnInit
{
  @ViewChild('stepper') stepper!: MatStepper;
  @ViewChild('tablaEngine') tablaEngine!: DataGridComponent<IEngineData>;
  @ViewChild('wheelTable') wheelTable!: DataGridComponent<IWheelData>;
  @ViewChild('batteryTable') batteryTable!: DataGridComponent<IBatteryData>;
  @ViewChild('classifierTable')
  classifierTable!: DataGridComponent<IBatteryData>;

  documentFiles: IFileInfo[] = [];

  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;
  inputRequeried = GlobalFormInputsMessage.INPUT_REQUIERED;
  nameMsg = GlobalFormInputsMessage.INPUT_BRAND;

  readonly isCreate = true;

  readonly type: CrudDialogTypeEnum = CrudDialogTypeEnum.CREATE;

  constructor(private downloadFileService: DownloadFileService) {
    super();
  }

  ngOnInit(): void {
    this.initFormSubscription();
  }

  next() {
    this.currentStep++;
    this.formPresenter.bruteForceFormClean();
    if (this.stepper.selectedIndex == 0) {
      this.setPrimaryData();
    }
    this.stepper.next();
  }

  back() {
    this.currentStep--;
    this.stepper.previous();
  }

  onDownloadFile(file: IFileInfo): void {
    this.downloadFileService.downloadFile(file.id);
  }

  getFileIcon(fileName: string): string {
    const extension = fileName.split('.').pop()?.toLowerCase() || '';

    const iconMap: { [key: string]: string } = {
      pdf: 'description',
      doc: 'description',
      docx: 'description',
      txt: 'article',
      jpg: 'image',
      jpeg: 'image',
      png: 'image',
      gif: 'image',
    };

    return iconMap[extension] || 'insert_drive_file';
  }

  truncateFileName(fileName: string): string {
    const maxLength = 15;
    if (fileName.length <= maxLength) return fileName;

    const extension = fileName.split('.').pop();
    const nameWithoutExtension = fileName.slice(0, fileName.lastIndexOf('.'));
    const truncatedName =
      nameWithoutExtension.slice(0, maxLength - extension!.length - 3) + '...';

    return truncatedName + '.' + extension;
  }

  protected async submit(): Promise<void> {
    let create: InventaryEquipmentCreateDto = new InventaryEquipmentCreateDto();
    create = {
      ...this.formPresenter.equipmentDataForm,
      classifier: (this.formPresenter.controls['classifier'] as any).value[
        'id'
      ],
    };

    const documents: string[] = [];
    const files = this.formPresenter.uploadService.getFileSub();
    if (files.length > 0) {
      try {
        const data = await lastValueFrom(
          this.formPresenter.uploadService
            .uploadMultipleFile(files)
            .pipe(take(1)),
        );

        for (const datum of data) {
          documents.push(datum.id);
        }
        console.log('Create con los documents: ', create);
      } catch (e) {
        console.log('Error subiendo ficheros...', e);
      }
    }

    create.documentIds = documents;

    console.log('Datos antes de enviar al backend: ', create);
    console.table(this.wheelService.getAllData());

    this.service
      .create(
        create,
        this.wheelService.getAllData(),
        this.engineService.getAllData(),
        this.batteryService.getAllData(),
      )
      .subscribe({
        next: () => {
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_ERROR,
            'error',
          );
        },
      });
  }
}
