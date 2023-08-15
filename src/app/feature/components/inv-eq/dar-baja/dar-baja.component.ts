import { Component, Inject } from '@angular/core';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { FormMaxLengthEnum } from '@shared/enums/form-max-length.enum';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { TitleComponent } from '@shared/components/title/title.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';
import {
  MatDialogModule,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { ICreateFormInvEq } from '@shared/interfaces/create-form- inv-eq';
import { InvEqService } from '../inv-eq.service';
import { MatDialog } from '@angular/material/dialog';

import { DarBajaUebComponent } from '../dar-baja/dar-baja-traslado-ueb/dar-baja-traslado-ueb.component';
import { DarBajaMismoOsdeComponent } from '../dar-baja/dar-baja-traslado-mismo-osde/dar-baja-traslado-mismo-osde.component';
import { DarBajaOtroOsdeComponent } from '../dar-baja/dar-baja-taslado-otro-osde/dar-baja-traslado-otro-osde.component';
import { DarBajaEmpresaExternaComponent } from '../dar-baja/dar-baja-traslado-empresa-externa/dar-baja-traslado-empresa-externa.component';
import { DarBajaTecnicaComponent } from '../dar-baja/dar-baja-tecnica/dar-baja-tecnica.component';

@Component({
  selector: 'ai-inv-eq-dbaja',
  templateUrl: './dar-baja.component.html',
  styleUrls: ['./dar-baja.component.scss'],
  standalone: true,
  providers: [InvEqService],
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
export class DarBajaComponent {
  selectTbaja?: string;

  tbajas: string[] = [
    'Baja técnica',
    'Traslado a empresa externa',
    'Traslado a otro Osde',
    'Traslado a empresa del mismo Osde',
    'Traslado a UEB de la misma empresa',
  ];

  constructor(
    private service: InvEqService,
    public dialogRef: MatDialogRef<ICreateFormInvEq>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
    public dialog: MatDialog
  ) {
    console.log('Esta es la data:', data);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(selected: unknown): void {
    //Todo: Hacer aquí la llamada a crear
    this.dialogRef.close(false);

    if (selected == this.tbajas[0]) {
      this.dialog
        .open(DarBajaTecnicaComponent, {
          disableClose: true,
          width: '1200px',
        })
        .afterClosed()
        .subscribe((result: boolean) => {
          console.log(result);
        });
    }

    if (selected == this.tbajas[1]) {
      this.dialog
        .open(DarBajaEmpresaExternaComponent, {
          disableClose: true,
          width: '1200px',
        })
        .afterClosed()
        .subscribe((result: boolean) => {
          console.log(result);
        });
    }

    if (selected == this.tbajas[2]) {
      this.dialog
        .open(DarBajaOtroOsdeComponent, {
          disableClose: true,
          width: '1200px',
        })
        .afterClosed()
        .subscribe((result: boolean) => {
          console.log(result);
        });
    }

    if (selected == this.tbajas[3]) {
      this.dialog
        .open(DarBajaMismoOsdeComponent, {
          disableClose: true,
          width: '1200px',
        })
        .afterClosed()
        .subscribe((result: boolean) => {
          console.log(result);
        });
    }

    if (selected == this.tbajas[4]) {
      this.dialog
        .open(DarBajaUebComponent, {
          disableClose: true,
          width: '1200px',
        })
        .afterClosed()
        .subscribe((result: boolean) => {
          console.log(result);
        });
    }
  }

  /* Hacer un metodo que valide que el nombre y las siglas solo contienen letras */
}
