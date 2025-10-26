/* eslint-disable max-len */
import {
  Component,
  ElementRef,
  OnInit,
  QueryList,
  ViewChild,
} from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { AllowedOperation } from '@shared/components/data-grid/component/enum/paginate-operator.enum';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { ModalComponent } from '../class/modal.class';
import { IBatteryData } from '../interface/battery-data.interface';
import { IEngineData } from '../interface/engine-data.interface';
import { IInventaryEquipment } from '../interface/inventary-equipment.interface';
import { IWheelData } from '../interface/wheel-data.interface';
import { MODAL_DEPENDENCIES } from './modal.dependencis';
import { DownloadFileService } from '@feature/components/inventary-equipment/download-file/download-file.service';
import { IFileInfo } from '@feature/components/inventary-equipment/download-file/file-info.interface';
import { InventaryEquipmentUpdateDto } from '@feature/components/inventary-equipment/class/inventary-equipment-update.dto';
import { lastValueFrom, take } from 'rxjs';

@Component({
  selector: 'ai-inventary-equipment-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  standalone: true,
  providers: MODAL_DEPENDENCIES.providers,
  imports: MODAL_DEPENDENCIES.imports,
})
export class EditComponent
  extends ModalComponent<EditComponent>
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

  readonly type: CrudDialogTypeEnum = CrudDialogTypeEnum.EDIT;
  readonly isCreate = false;
  page: IPaginateDTO = {
    skip: 0,
    take: 1,
    orSearchFields: [
      {
        field: 'equipment.id',
        operation: 'EQUALS' as AllowedOperation,
        values: [this.id],
      },
    ],
  };

  constructor(private downloadFileService: DownloadFileService) {
    super();
  }

  get id(): string {
    return this.data.id ?? '';
  }

  ngOnInit(): void {
    this.chargeData();
    this.initFormSubscription();
  }

  next() {
    this.currentStep++;
    if (this.stepper.selectedIndex == 0) {
      this.setPrimaryData();
    }
    this.stepper.next();
  }

  back() {
    this.currentStep--;
    this.stepper.previous();
  }

  chargeData(): Promise<void> {
    return new Promise((resolve) => {
      console.log('this.page', this.page);
      this.service
        .findOnePagination(
          this.page.skip,
          this.page.take,
          undefined,
          undefined,
          this.page.orSearchFields,
        )
        .subscribe((data) => {
          const equipmentData = data.items[0];
          if (equipmentData) {
            console.log('Serial number', equipmentData.sNumber);
            console.log('Datos del equipo: ', equipmentData);

            this.loadDocumentFiles(equipmentData.documentIds || []);

            const newData: IInventaryEquipment = {
              id: equipmentData.id,
              noInventary: equipmentData.noInventary,
              classifier: equipmentData.classifier,
              original: equipmentData.original,
              vin: equipmentData.vin,
              tuition: equipmentData.tuition,
              sNumber:
                equipmentData.sNumber == null
                  ? undefined
                  : equipmentData.sNumber,
              fundamental: equipmentData.fundamental,
              uomPF: equipmentData.uomPF,
              manofactureYear: equipmentData.manofactureYear,
              startUp: equipmentData.startUp,
              adqValue: equipmentData.adqValue ?? 9909,
              weigth: equipmentData.weigth,
              uomW: equipmentData.uomW,
              useLife: equipmentData.useLife,
              price: equipmentData.price,
              weigthG: equipmentData.weigthG,
              uomWG: equipmentData.uomWG,
              initialValue: equipmentData.initialValue,
              observation: equipmentData.observation,
              // brandModelE: equipmentData.brandModelE,
              currentSituation: equipmentData.currentSituation,
              technicalState: equipmentData.technicalState,
              legalPerson: equipmentData.legalPerson,
              province: equipmentData.province,
              tankCapacity: equipmentData.tankCapacity,
              equipmentBattery: equipmentData.equipmentBattery,
              equipmentEngine: equipmentData.equipmentEngine,
              equipmentWheel: equipmentData.equipmentWheel,
              documentIds: equipmentData.documentIds,
            };

            console.log('Data a editar: ', equipmentData);
            this.formPresenter.fillData(newData);

            this.batteryService.filData(equipmentData.equipmentBattery ?? []);

            this.engineService.filData(equipmentData.equipmentEngine ?? []);

            this.wheelService.filData(equipmentData.equipmentWheel ?? []);

            this.tablaEngine.reloadData();
            this.wheelTable.reloadData();
            this.batteryTable.reloadData();
          }
        });
      resolve();
    });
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
    const update: InventaryEquipmentUpdateDto = {
      id: this.id,
      ...this.formPresenter.equipmentDataForm,
      classifier: (this.formPresenter.controls['classifier'] as any).value[
        'id'
      ],
    };

    const documents: string[] = [];
    if (this.formPresenter.uploadService.getFileSub().length > 0) {
      try {
        const data = await lastValueFrom(
          this.formPresenter.uploadService
            .uploadMultipleFile(this.formPresenter.uploadService.getFileSub())
            .pipe(take(1)),
        );

        for (const datum of data) {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          documents.push(datum.id);
        }
      } catch (e) {
        console.log('Error subiendo ficheros...', e);
      }
    }

    if (
      update.documentIds &&
      update.documentIds.length > 0 &&
      documents.length > 0
    ) {
      update.documentIds = [];
      update.documentIds = documents;
    } else {
      update.documentIds = documents;
    }

    this.service
      .edit(
        update,
        this.wheelService.getAllData(),
        this.engineService.getAllData(),
        this.batteryService.getAllData(),
      )
      .subscribe({
        next: () => {
          this.dialogRef.close(true);
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_SUCCESSFUL,
            'success',
          );
        },
        error: () => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_ERROR,
            'error',
          );
        },
      });
  }

  private loadDocumentFiles(documentIds: string[]): void {
    this.documentFiles = documentIds.map((id) => ({
      id: id,
      name: `Documento_${id.substring(0, 8)}`, // Nombre genérico para el archivo
      type: 'application/octet-stream', // Tipo genérico
    }));
  }
}
