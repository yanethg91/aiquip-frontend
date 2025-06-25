import { Component, Inject, OnInit } from '@angular/core';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { TitleComponent } from '@shared/components/title/title.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { ICreateFormInvEq } from '@shared/interfaces/create-form- inv-eq';

import { UnsubscribeUebComponent } from './unsubscribe-tranfer-ueb/unsubscribe-tranfer-ueb.component';
import { UnsubscribeSameOsdeComponent } from './unsubscribe-tranfer-same-osde/unsubscribe-tranfer-same-osde.component';
import { UnsubscribeTranferAnotherOsdeComponent } from './unsubscribe-tranfer-another-osde/unsubscribe-tranfer-another-osde.component';
import { UnsubscribeTranferExternalCompanyComponent } from './unsubscribe-tranfer-external-company/unsubscribe-tranfer-external-company.component';
import { UnsubscribeTecnComponent } from './unsubscribe-tecn/unsubscribe-tecn.component';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IEquipment } from '@feature/components/inv-eq/interface/equipment.interface';
import { IDowngradeType } from './interfaces/related -with-downgrades-interface';
import { TechLowTypeService } from '@feature/components/workflow-status-transition/tech-low-type.service';
import { UnsubscribeTranferUebNoMiconsComponent } from './unsubscribe-tranfer-ueb-no-micons/unsubscribe-tranfer-ueb-no-micons.component';

@Component({
  selector: 'ai-inv-eq-dbaja',
  templateUrl: './unsubscribe.component.html',
  styleUrls: ['./unsubscribe.component.scss'],
  standalone: true,
  providers: [InventaryEquipmentService, TechLowTypeService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    FlexModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    DragDropModule,
    TitleComponent,
    MatRadioModule,
  ],
})
export class UnsubscribeComponent implements OnInit {
  selectTbaja?: IDowngradeType;
  equipmenteSelectedData!: IEquipment;

  tbajas: { name: string; typeId: number }[] = [];
  constructor(
    public dialogRef: MatDialogRef<ICreateFormInvEq>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
    public dialog: MatDialog,
    private techLowTypeService: TechLowTypeService,
  ) {}

  ngOnInit(): void {
    this.getLowTypes();
  }

  getLowTypes(): void {
    const page = { skip: 0, take: 100 };

    this.techLowTypeService.findTechLowTypesFullData(page).subscribe(
      (data) => {
        this.tbajas = data.items
          .map((item: IDowngradeType) => ({
            id: item.id,
            name: item.name,
            typeId: item.typeId,
          }))
          .sort((a, b) => a.typeId - b.typeId); // Orden ascendente por typeId
      },
      (error) => {
        console.error('Error al obtener bajas:', error);
      },
    );
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(selected: IDowngradeType | undefined): void {
    //Validando si ya tiene una baja asociada
    if (
      this.data.obj.technicalDowngradeRequest != null ||
      this.data.obj.transferDowngradeRequest != null
    ) {
      this.snackBarService.openSnackBar(
        'Ese equipo ya tiene una solicitud de baja asociada',
        'error',
      );
    } else {
      this.dialogRef.close(false);

      console.log(selected?.typeId);

      if (selected?.typeId == 1) {
        if (
          (this.data.obj.technicalState.name == 'Bueno' ||
            this.data.obj.technicalState.name == 'Regular') &&
          this.data.obj.currentSituation.name == 'Producción'
        ) {
          this.snackBarService.openSnackBar(
            'Ese equipo no cumple con los requisitos para darle de baja técnica',
            'error',
          );
        } else {
          this.dialog
            .open(UnsubscribeTecnComponent, {
              disableClose: true,
              width: '1200px',
              data: this.data,
            })
            .afterClosed()
            .subscribe((result: boolean) => {
              console.log(result);
            });
        }
      }

      if (selected?.typeId == 2) {
        this.dialog
          .open(UnsubscribeTranferExternalCompanyComponent, {
            disableClose: true,
            width: '1200px',
            data: this.data,
          })
          .afterClosed()
          .subscribe((result: boolean) => {
            console.log(result);
          });
      }

      if (selected?.typeId == 3) {
        this.dialog
          .open(UnsubscribeTranferAnotherOsdeComponent, {
            disableClose: true,
            width: '1200px',
            data: this.data,
          })
          .afterClosed()
          .subscribe((result: boolean) => {
            console.log(result);
          });
      }

      if (selected?.typeId == 4) {
        this.dialog
          .open(UnsubscribeSameOsdeComponent, {
            disableClose: true,
            width: '1200px',
            data: this.data,
          })
          .afterClosed()
          .subscribe((result: boolean) => {
            console.log(result);
          });
      }

      if (selected?.typeId == 5) {
        this.dialog
          .open(UnsubscribeTranferUebNoMiconsComponent, {
            disableClose: true,
            width: '1200px',
            data: this.data,
          })
          .afterClosed()
          .subscribe((result: boolean) => {
            console.log(result);
          });
      }
    }
  }
}
