import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TitleComponent } from '@shared/components/title/title.component';
import { CreateDialogData } from '@shared/interfaces';
import { ICG20 } from '@shared/interfaces/cg20.interface';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
//PDFMake
import { PageSize } from 'pdfmake/interfaces';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';

@Component({
  selector: 'ai-cg20',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    FlexModule,
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    DragDropModule,
    TitleComponent,
    MatGridListModule,
    MatCheckboxModule,
    MatRadioModule,
  ],
  templateUrl: './cg20.component.html',
  styleUrl: './cg20.component.scss',
})
export class Cg20Component implements OnInit {
  //System-Date
  currentDate: Date;
  formatedCurrentDate: string;

  //Data
  aprov: string[] = ['APROBADA', 'DENEGADA'];

  requestDate: string = '';
  issuingLegalPersonName: string = '';
  issuingLegalPersonCode: string = '';
  eqProvince: string = '';
  province: string = '';
  equipmentType: string = '';
  equipmentBrand: string = '';
  equipmentModel: string = '';
  equipmentNoInventary: string = '';
  equipmentTuition: string = '';
  equipmentSNumber: string = '';
  equipmentManofacturedYear: string = '';
  saleValue: string = '';
  replacement: string = '';
  capRepair: string = '';
  tsG: string = '';
  tsR: string = '';
  tsB: string = '';
  reason: string = '';
  applicantDirectorRol: string = '';
  applicantContRol: string = '';
  receivingLegalPersonName: string = '';
  receivingLegalPersonCode: string = '';
  receivingLegalPersonProvince: string = '';
  interestedDirectorRol: string = '';
  interestedContRol: string = '';
  requestNumber: string = '';

  constructor(
    public dialogRef: MatDialogRef<ICG20>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
  ) {
    //Date and format
    this.currentDate = new Date();
    this.formatedCurrentDate = this.currentDate.toLocaleDateString('es-ES', {
      weekday: 'long', // nombre del día de la semana
      day: '2-digit', // día del mes
      month: '2-digit', // nombre del mes
      year: 'numeric', // año
    });
  }

  ngOnInit() {
    console.log(this.data.obj);
    this.requestDate = this.data.obj.requestDate;
    this.issuingLegalPersonName = this.data.obj.issuingLegalPerson.name;
    this.issuingLegalPersonCode = this.data.obj.issuingLegalPerson.registryCode;
    this.eqProvince = this.data.obj.equipment.province.name;
    this.equipmentType = this.data.obj.equipment.classifier.equipmentType.name;
    this.equipmentBrand = this.data.obj.equipment.classifier.brand.name;
    this.equipmentModel = this.data.obj.equipment.classifier.model.name;
    this.equipmentNoInventary = this.data.obj.equipment.noInventary;
    this.equipmentTuition = this.data.obj.equipment.tuition || 'No tiene';
    this.equipmentSNumber = this.data.obj.equipment.sNumber || 'No tiene';
    this.equipmentManofacturedYear = this.data.obj.equipment.manofacturedYear;
    this.saleValue = this.data.obj.saleValue;
    this.replacement = this.data.obj.replacement;
    this.capRepair = this.data.obj.capRepair;
    switch (this.data.obj.equipment.technicalState.name) {
      case 'Bueno':
        this.tsG = 'X';
        break;

      case 'Regular':
        this.tsR = 'X';
        break;

      case 'Malo':
        this.tsB = 'X';
        break;
    }
    this.reason = this.data.obj.reason;
    this.applicantDirectorRol = this.data.obj.applicantDirectorRol;
    this.applicantContRol = this.data.obj.applicantContRol;
    this.receivingLegalPersonName = this.data.obj.receivingLegalPerson.name;
    this.receivingLegalPersonCode =
      this.data.obj.receivingLegalPerson.registryCode;
    this.province = this.data.obj.province.name;
    this.interestedDirectorRol = this.data.obj.interestedDirectorRol;
    this.interestedContRol = this.data.obj.interestedContRol;
    this.requestNumber = this.data.obj.requestNumber;
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  print() {
    const docDefinition = {
      pageSize: 'A3' as PageSize,

      content: [
        {
          text: 'CG-20',
          style: 'header',
        },
        {
          table: {
            headerRows: 1,
            widths: ['*', '*', '*', '*', '*', '*', '*', '*', '*', '*'],
            body: [
              [
                //HEADER
                {
                  text: 'MINISTERIO DE LA CONSTRUCCIÓN\nDIRECCIÓN DE EQUIPOS',
                  colSpan: 4,
                  rowSpan: 3,
                  alignment: 'center',
                  margin: [0, 10, 0, 10],
                  bold: true,
                },
                {},
                {},
                {},
                {
                  text: 'SOLICITUD DE VENTA DE MEDIOS BÁSICOS\nEQUIPOS\nMODELO CG-20',
                  colSpan: 4,
                  rowSpan: 3,
                  alignment: 'center',
                  margin: [0, 5, 0, 5],
                  bold: true,
                },
                {},
                {},
                {},
                {
                  text: 'FECHA',
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'center',
                  bold: true,
                },
                {},
              ],
              [
                {},
                {},
                {},
                {},
                {},
                {},
                {},
                {},
                {
                  text: 'D | M | A',
                  colSpan: 2,
                  alignment: 'center',
                  bold: true,
                },
              ],
              [
                {},
                {},
                {},
                {},
                {},
                {},
                {},
                {},
                {
                  text: this.requestDate,
                  colSpan: 2,
                  alignment: 'center',
                  bold: true,
                  margin: [75, 0, 0, 0],
                },
              ],

              //SUBHEADER 1
              [
                {
                  text: '1. -EMISOR',
                  colSpan: 10,
                  alignment: 'left',
                  bold: true,
                },
              ],
              [
                {
                  text: 'Código: ' + this.issuingLegalPersonCode,
                  colSpan: 5,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {},
                {},
                {
                  text: 'Entidad: ' + this.issuingLegalPersonName,
                  colSpan: 5,
                  alignment: 'left',
                  bold: false,
                },
              ],
              [
                {
                  text: 'Organismo: ',
                  colSpan: 5,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {},
                {},
                {
                  text: 'Provincia: ' + this.eqProvince,
                  colSpan: 5,
                  alignment: 'left',
                  bold: false,
                },
              ],

              //SUBHEADER 2
              [
                {
                  text: '2. -EQUIPO (MAQUINARIA)',
                  colSpan: 10,
                  alignment: 'left',
                  bold: true,
                },
              ],
              [
                {
                  text: 'TIPO: ' + this.equipmentType,
                  colSpan: 4,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'MARCA: ' + this.equipmentBrand,
                  colSpan: 2,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {
                  text: 'Modelo: ' + this.equipmentModel,
                  colSpan: 2,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {
                  text: 'NO-INV: ' + this.equipmentNoInventary,
                  colSpan: 2,
                  alignment: 'left',
                  bold: false,
                },
              ],
              [
                {
                  text: 'CHAPA: ' + this.equipmentTuition,
                  colSpan: 3,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'SERIRE: ' + this.equipmentSNumber,
                  colSpan: 3,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'OTROS: ',
                  colSpan: 4,
                  alignment: 'left',
                  bold: false,
                },
              ],

              //SUBHEADER 3
              [
                {
                  text: '3. -COSTO (PRECIO DE VENTA)',
                  colSpan: 10,
                  alignment: 'left',
                  bold: true,
                },
              ],
              [
                {
                  text: 'VALOR DE VENTA:',
                  colSpan: 4,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'DEPRECIACIÓN ACUMULADA:',
                  colSpan: 6,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {},
                {},
              ],
              [
                {
                  text: this.saleValue,
                  colSpan: 4,
                  rowSpan: 2,
                  margin: [0, 8, 0, 8],
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'REPOSICIÓN',
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'REPARAC. CAPITALIZABLE',
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
              ],
              [
                {},
                {},
                {},
                {},
                {
                  text: this.replacement,
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: this.capRepair,
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
              ],

              //SUBHEADER 4
              [
                {
                  text: '4. -ESTADO TÉCNICO',
                  colSpan: 10,
                  alignment: 'left',
                  bold: true,
                },
              ],
              [
                {
                  text: 'BUENO',
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'REGULAR',
                  colSpan: 4,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'MALO',
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
              ],
              [
                {
                  text: this.tsG,
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: this.tsR,
                  colSpan: 4,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: this.tsB,
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
              ],

              //SUBHEADER 5
              [
                {
                  text: '5. -RAZÓN POR LA CUAL SE PROPONE LA VENTA',
                  colSpan: 10,
                  alignment: 'left',
                  bold: true,
                },
              ],
              [
                {
                  text: this.reason,
                  colSpan: 10,
                  alignment: 'left',
                  bold: false,
                },
              ],

              //SUBHEADER 6
              [
                {
                  text: '6. -SOLICITANTES DE LA VENTA',
                  colSpan: 10,
                  alignment: 'left',
                  bold: true,
                },
              ],
              [
                {
                  text: 'NOMBRE Y APELLIDOS',
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'CARGO',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {
                  text: 'NOMBRE Y APELLIDOS',
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'CARGO',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
              ],
              [
                {
                  text: this.applicantDirectorRol,
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'Director',
                  colSpan: 2,
                  rowSpan: 2,
                  margin: [0, 8, 0, 8],
                  alignment: 'center',
                  bold: false,
                },
                {},
                {
                  text: this.applicantContRol,
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'Cont-Finz',
                  colSpan: 2,
                  rowSpan: 2,
                  margin: [0, 8, 0, 8],
                  alignment: 'center',
                  bold: false,
                },
                {},
              ],
              [
                {
                  text: 'FIRMA (CUÑO):',
                  colSpan: 3,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {},
                {},
                {
                  text: 'FIRMA (CUÑO):',
                  colSpan: 3,
                  alignment: 'left',
                  bold: false,
                },
              ],

              //SUBHEADER 7
              [
                {
                  text: '7. -ENTIDAD INTERESADA EN COMPRARLO',
                  colSpan: 10,
                  alignment: 'left',
                  bold: true,
                },
              ],
              [
                {
                  text: 'Código: ' + this.receivingLegalPersonCode,
                  colSpan: 5,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {},
                {},
                {
                  text: 'Entidad: ' + this.receivingLegalPersonName,
                  colSpan: 5,
                  alignment: 'left',
                  bold: false,
                },
              ],
              [
                {
                  text: 'Organismo: ',
                  colSpan: 5,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {},
                {},
                {
                  text: 'Provincia: ' + this.province,
                  colSpan: 5,
                  alignment: 'left',
                  bold: false,
                },
              ],
              [
                {
                  text: 'NOMBRE Y APELLIDOS',
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'CARGO',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {
                  text: 'NOMBRE Y APELLIDOS',
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'CARGO',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
              ],
              [
                {
                  text: this.interestedDirectorRol,
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'Director',
                  colSpan: 2,
                  rowSpan: 2,
                  margin: [0, 8, 0, 8],
                  alignment: 'center',
                  bold: false,
                },
                {},
                {
                  text: this.interestedContRol,
                  colSpan: 3,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'Cont-Finz',
                  colSpan: 2,
                  rowSpan: 2,
                  margin: [0, 8, 0, 8],
                  alignment: 'center',
                  bold: false,
                },
                {},
              ],
              [
                {
                  text: 'FIRMA (CUÑO):',
                  colSpan: 3,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {},
                {},
                {
                  text: 'FIRMA (CUÑO):',
                  colSpan: 3,
                  alignment: 'left',
                  bold: false,
                },
              ],

              //SUBHEADER 8
              [
                {
                  text: '8. -SOLICITUD',
                  colSpan: 2,
                  rowSpan: 3,
                  margin: [0, 10, 0, 10],
                  alignment: 'left',
                  bold: true,
                },
                {},
                {
                  text: 'No: ' + this.requestNumber,
                  colSpan: 3,
                  rowSpan: 3,
                  margin: [0, 10, 0, 10],
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {
                  text: 'Aprobada                ' + '               Denegada',
                  colSpan: 5,
                  rowSpan: 3,
                  margin: [0, 10, 0, 10],
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {},
              ],
              [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
              [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}],
              [
                {
                  text: 'NOMBRE Y APELLIDOS',
                  colSpan: 4,
                  rowSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'CARGO',
                  colSpan: 4,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'FECHA',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
              ],
              [
                {},
                {},
                {},
                {},
                {
                  text: 'Director de equipos',
                  colSpan: 4,
                  rowSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'D | M | A',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
              ],
              [
                {
                  text: 'FIRMA(CUÑO)',
                  colSpan: 4,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {},
                {},
                {},
                {},
                {},
                {
                  text: '',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
              ],
              [
                {
                  text: 'MOTIVOS DE LA DENEGACIÓN',
                  colSpan: 10,
                  alignment: 'left',
                  bold: false,
                },
              ],

              //SUBHEADER 9
              [
                {
                  text: '9. -APROBACIÓN: ' + '               VISTO BUENO',
                  colSpan: 10,
                  alignment: 'left',
                  bold: true,
                },
              ],
              [
                {
                  text: 'NOMBRE Y APELLIDOS',
                  colSpan: 4,
                  rowSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'CARGO',
                  colSpan: 4,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'FECHA',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
              ],
              [
                {},
                {},
                {},
                {},
                {
                  text: 'Autoridad Facultada',
                  colSpan: 4,
                  rowSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
                {},
                {},
                {
                  text: 'D | M | A',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
              ],
              [
                {
                  text: 'FIRMA(CUÑO)',
                  colSpan: 4,
                  alignment: 'left',
                  bold: false,
                },
                {},
                {},
                {},
                {},
                {},
                {},
                {},
                {
                  text: '',
                  colSpan: 2,
                  alignment: 'center',
                  bold: false,
                },
                {},
              ],
            ],
          },
          layout: {
            hLineWidth: function (i: number, node: any) {
              return 1;
            },
            vLineWidth: function (i: number, node: any) {
              return 1;
            },
          },
        },
      ],
      styles: {
        header: {
          fontSize: 18,
          bold: true,
        },
      },
    };
    pdfMake.vfs = pdfFonts.pdfMake.vfs;
    pdfMake.createPdf(docDefinition).open();
  }
}
