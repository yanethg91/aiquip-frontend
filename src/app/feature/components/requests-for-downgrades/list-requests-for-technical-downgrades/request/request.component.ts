import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { CreateDialogData } from '@shared/interfaces';
import { IRequestTechDowngrade } from '@shared/interfaces/request-tech-downgrade.interface';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TitleComponent } from '@shared/components/title/title.component';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';

//PDFMake
import { PageSize, TDocumentDefinitions } from 'pdfmake/interfaces';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'ai-request',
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
  templateUrl: './request.component.html',
  styleUrl: './request.component.scss',
})
export class RequestComponent implements OnInit {
  //System-Date
  currentDate: Date;
  formatedCurrentDate: string;

  //Data
  requestDate: string = '';
  equipmentCode: string = '';
  equipmentType: string = '';
  equipmentInventary: string = '';
  equipmentFundamental: string = '';
  equipmentLocation: string = '';
  equipmentCountry: string = '';
  equipmentSNumber: string = '';
  equipmentBrand: string = '';
  equipmentManofacturedYear: string = '';
  equipmentStartUp: string = '';
  equipmentModel: string = '';
  equipmentInitialValue: string = '';
  equipmentCurrentValue: string = '';
  equipmentTuition: string = '';
  equipmentTechnicalState: string = '';
  equipmentEngineBrand: string = '';
  equipmentEnginePower: string = '';
  equipmentEngineSerial: string = '';
  description: string = '';
  techParams: string = '';
  otherBasicParams: string = '';
  attBasicParams: string = '';
  madeByName: string = '';
  madeByPosition: string = '';
  approvedByName: string = '';
  approvedByPosition: string = '';
  updatedDate: string = '';
  equipmentLegalPerson: string = '';
  equipmentLegalPersonCode: string = '';
  repairsNumber: string = '';
  stoppageDate: string = '';
  estimatedRepairCost: string = '';
  techEvaluation: string = '';
  economicEvaluation: string = '';
  commissionConclusions: string = '';
  destination: string = '';
  commissionPresident: string = '';
  commissionPresidentDate: string = '';
  generalDirector: string = '';
  generalDirectorDate: string = '';
  economicDirector: string = '';
  economicDirectorDate: string = '';
  equipmentDirector: string = '';
  equipmentDirectorDate: string = '';
  reparationEntityDirector: string = '';
  reparationEntityDirectorDate: string = '';

  constructor(
    public dialogRef: MatDialogRef<IRequestTechDowngrade>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
  ) {
    //Date and format
    this.currentDate = new Date();
    this.formatedCurrentDate = this.currentDate.toLocaleDateString('es-ES', {
      day: '2-digit', // día del mes
      month: '2-digit', // nombre del mes
      year: 'numeric', // año
    });
  }

  ngOnInit(): void {
    this.requestDate = this.data.obj.requestDate;
    this.equipmentLegalPerson = this.data.obj.equipment.legalPerson.name;
    this.equipmentCode = this.data.obj.equipment.classifier.code;
    this.equipmentType = this.data.obj.equipment.classifier.equipmentType.name;
    this.equipmentInventary = this.data.obj.equipment.noInventary;
    this.equipmentFundamental = this.data.obj.equipment.fundamental;
    this.equipmentLocation = this.data.obj.equipment.province.name;
    this.equipmentCountry = this.data.obj.equipment.classifier.country.name;
    this.equipmentSNumber = this.data.obj.equipment.sNumber;
    this.equipmentBrand = this.data.obj.equipment.classifier.brand.name;
    this.equipmentManofacturedYear = this.data.obj.equipment.manofactureYear;
    this.equipmentStartUp = this.data.obj.equipment.startUp;
    this.equipmentModel = this.data.obj.equipment.classifier.model.name;
    this.equipmentInitialValue = this.data.obj.equipment.initialValue;
    this.equipmentCurrentValue = this.data.obj.equipment.price || '0';
    this.equipmentTuition = this.data.obj.equipment.tuition || 'No tiene';
    this.equipmentTechnicalState = this.data.obj.equipment.technicalState.name;
    this.equipmentEngineBrand =
      this.data.obj.equipment.equipmentEngine.brandModel || '-';
    this.equipmentEnginePower =
      this.data.obj.equipment.equipmentEngine.power || '-';
    this.equipmentEngineSerial =
      this.data.obj.equipment.equipmentEngine.serialNumber || '-';
    this.description = this.data.obj.equipment.observation;
    this.techParams = this.data.obj.techParams;
    this.otherBasicParams = this.data.obj.otherBasicParams;
    this.attBasicParams = this.data.obj.attBasicParams;
    this.madeByName = this.data.obj.madeBy.name;
    this.madeByPosition = this.data.obj.madeBy.position;
    this.approvedByName = this.data.obj.approvedBy.name;
    this.approvedByPosition = this.data.obj.approvedBy.position;
    this.updatedDate = this.data.obj.updatedDate;
    this.equipmentLegalPerson = this.data.obj.equipment.legalPerson.name;
    this.equipmentLegalPersonCode =
      this.data.obj.equipment.legalPerson.registryCode;
    this.repairsNumber = this.data.obj.repairsNumber;
    this.stoppageDate = this.data.obj.stoppageDate;
    this.estimatedRepairCost = this.data.obj.estimatedRepairCost;
    this.techEvaluation = this.data.obj.techEvaluation;
    this.economicEvaluation = this.data.obj.economicEvaluation;
    this.commissionConclusions = this.data.obj.commissionConclusions;
    this.destination = this.data.obj.destination;
    this.commissionPresident = this.data.obj.commissionPresident;
    this.commissionPresidentDate = this.data.obj.commissionPresidentDate;
    this.generalDirector = this.data.obj.generalDirector;
    this.generalDirectorDate = this.data.obj.generalDirectorDate;
    this.economicDirector = this.data.obj.economicDirector;
    this.economicDirectorDate = this.data.obj.economicDirectorDate;
    this.equipmentDirector = this.data.obj.equipmentDirector;
    this.equipmentDirectorDate = this.data.obj.equipmentDirectorDate;
    this.reparationEntityDirector = this.data.obj.reparationEntityDirector;
    this.reparationEntityDirectorDate =
      this.data.obj.reparationEntityDirectorDate;
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  print() {
    const docDefinition: TDocumentDefinitions = {
      pageSize: 'A2' as PageSize,
      content: [
        //GENERAL HEADER
        {
          text: 'Solicitud de Baja Técnica',
          style: 'header',
          margin: [0, 0, 0, 20],
        },

        //HEADER TABLE
        {
          table: {
            headerRows: 1,
            widths: Array(12).fill('*'), //12 Columns
            body: [
              //ROW 1
              [
                {
                  text:
                    'MINISTERIO DE LA CONSTRUCCIÓN\nDirección de equipos\nEntidad: ' +
                    this.equipmentLegalPerson,
                  colSpan: 5,
                  rowSpan: 3,
                  alignment: 'left',
                  margin: [0, 5, 0, 5],
                  bold: true,
                },
                {},
                {},
                {},
                {},

                {
                  text: 'Catálogo de Maquinaria\nde la construcción\nParámetros-Técnicos',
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
                {
                  text: 'Página\n\nNo. 1',
                  colSpan: 1,
                  rowSpan: 3,
                  alignment: 'left',
                  margin: [0, 5, 0, 5],
                  bold: true,
                },
              ],
              //ROW 2
              [
                {},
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
              //ROW 3
              [
                {},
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

              //SPACER 1
              [
                {
                  text: '',
                  colSpan: 12,
                },
              ],
              //SPACER 2
              [
                {
                  text: '',
                  colSpan: 12,
                },
              ],
              //SPACER 3
              [
                {
                  text: '',
                  colSpan: 12,
                },
              ],
            ],
          },
          //HEADER TABLE LAYOUT
          layout: {
            hLineWidth: (i: number, node: any) => {
              // Elimina líneas horizontales para las filas tipo "SPACER"
              if (i === 4 || i === 5 || i === 6) {
                return 0; // Sin líneas horizontales para los SPACER
              }
              return 1; // Líneas normales para el resto
            },
            vLineWidth: (i: number, node: any) => 1, // Mantén líneas verticales
          },
        },

        //EQUIPMENT DATA TABLE
        {
          table: {
            widths: Array(12).fill('*'),
            body: [
              // ROW 1
              [
                {
                  text: 'Código: ' + this.equipmentCode,
                  colSpan: 5,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                {
                  text: 'Tipo: ' + this.equipmentType,
                  colSpan: 4,
                  alignment: 'left',
                },
                '',
                '',
                '',
                {
                  text: this.equipmentLocation,
                  colSpan: 3,
                  rowSpan: 3,
                  alignment: 'center',
                  margin: [0, 20, 0, 20],
                },
                '',
                '',
              ],
              // ROW 2
              [
                {
                  text: 'Inventario: ' + this.equipmentInventary,
                  colSpan: 5,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                {
                  text: 'P. Básico: ' + this.equipmentFundamental,
                  colSpan: 4,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                '',
                '',
              ],
              // ROW 3
              [
                {
                  text: 'País: ' + this.equipmentCountry,
                  colSpan: 5,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                {
                  text: 'Serie: ' + this.equipmentSNumber,
                  colSpan: 4,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                '',
                '',
              ],
              // ROW 4
              [
                {
                  text: 'Marca: ' + this.equipmentBrand,
                  colSpan: 5,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                {
                  text: 'Año/Fabracación: ' + this.equipmentManofacturedYear,
                  colSpan: 4,
                  alignment: 'left',
                },
                '',
                '',
                '',
                {
                  text: 'P.Marcha: ' + this.equipmentStartUp,
                  colSpan: 3,
                  alignment: 'left',
                },
              ],

              // ROW 5
              [
                {
                  text: 'Modelo: ' + this.equipmentModel,
                  colSpan: 5,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                {
                  text: 'Valor Inicial: ' + this.equipmentInitialValue,
                  colSpan: 4,
                  alignment: 'left',
                },
                '',
                '',
                '',
                {
                  text: 'Actual: ' + this.equipmentCurrentValue,
                  colSpan: 3,
                  alignment: 'left',
                },
              ],

              // ROW 6
              [
                {
                  text: 'Matrículo: ' + this.equipmentTuition,
                  colSpan: 5,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                {
                  text: 'Estado Técnico: ' + this.equipmentTechnicalState,
                  colSpan: 7,
                  alignment: 'left',
                },
              ],

              // ROW 6
              [
                {
                  text: 'Motor-Marca',
                  colSpan: 5,
                  alignment: 'left',
                  bold: true,
                },
                '',
                '',
                '',
                '',
                {
                  text: 'Potencia',
                  colSpan: 4,
                  alignment: 'left',
                  bold: true,
                },
                '',
                '',
                '',
                {
                  text: 'Serie',
                  colSpan: 3,
                  alignment: 'left',
                  bold: true,
                },
              ],

              // ROW 7
              [
                {
                  text:
                    'Motor ' +
                    this.equipmentEngineBrand +
                    ', Serie del Motor ' +
                    this.equipmentEngineSerial +
                    ', ' +
                    this.equipmentEnginePower,
                  colSpan: 12,
                  rowSpan: 2,
                  alignment: 'left',
                  margin: [0, 20, 0, 20],
                },
              ],

              // ROW 8
              [
                {
                  text: ' ',
                  colSpan: 12,
                  alignment: 'left',
                },
              ],

              // ROW 9
              [
                {
                  text: 'Parámetros-Técnicos-Equipo Base',
                  colSpan: 9,
                  alignment: 'left',
                  bold: true,
                },
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                {
                  text: 'Parámetros-Básicos Otros',
                  colSpan: 3,
                  alignment: 'left',
                  bold: true,
                },
                '',
                '',
              ],

              // ROW 10
              [
                {
                  text: this.techParams,
                  colSpan: 9,
                  rowSpan: 2,
                  alignment: 'left',
                  margin: [0, 20, 0, 20],
                },
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                {
                  text: this.otherBasicParams,
                  colSpan: 3,
                  rowSpan: 2,
                  alignment: 'left',
                  margin: [0, 20, 0, 20],
                },
              ],

              // ROW 11
              [
                {
                  text: ' ',
                  colSpan: 9,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                {
                  text: ' ',
                  colSpan: 3,
                  alignment: 'left',
                },
              ],

              // ROW 12
              [
                {
                  text: 'Parámetros-Básicos Aditamentos',
                  colSpan: 9,
                  alignment: 'left',
                  bold: true,
                },
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                {
                  text: 'Foto del Equipo',
                  colSpan: 3,
                  alignment: 'left',
                  bold: true,
                },
                '',
                '',
              ],

              // ROW 13
              [
                {
                  text: this.attBasicParams,
                  colSpan: 9,
                  rowSpan: 2,
                  alignment: 'left',
                  margin: [0, 20, 0, 20],
                },
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                {
                  text: 'No Tiene',
                  colSpan: 3,
                  rowSpan: 2,
                  alignment: 'left',
                  margin: [0, 20, 0, 20],
                },
              ],

              // ROW 14
              [
                {
                  text: ' ',
                  colSpan: 9,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                '',
                {
                  text: ' ',
                  colSpan: 3,
                  alignment: 'left',
                },
              ],

              //SPACER 1
              [
                {
                  text: '',
                  colSpan: 12,
                },
              ],
              //SPACER 2
              [
                {
                  text: '',
                  colSpan: 12,
                },
              ],
              //SPACER 3
              [
                {
                  text: '',
                  colSpan: 12,
                },
              ],
            ],
          },

          //EQUIPMENT TABLE LAYOUT
          layout: {
            hLineWidth: (i: number, node: any) => {
              // Elimina líneas horizontales para las filas tipo "SPACER"
              if (i === 16 || i === 17 || i === 18) {
                return 0; // Sin líneas horizontales para los SPACER
              }
              return 1; // Líneas normales para el resto
            },
            vLineWidth: (i: number, node: any) => 1, // Mantén líneas verticales
          },
          // layout: {
          //   hLineWidth: function (i: number, node: any) {
          //     return 1;
          //   },
          //   vLineWidth: function (i: number, node: any) {
          //     return 1;
          //   },
          // },
        },

        //CREATION & APPROVAL
        {
          table: {
            widths: Array(12).fill('*'), //12 Columns
            body: [
              //ROW 1
              [
                {
                  text: 'Confeccionado',
                  colSpan: 6,
                  alignment: 'center',
                  bold: true,
                  margin: [0, 5, 0, 5],
                },
                '',
                '',
                '',
                '',
                '',
                {
                  text: 'Aprobado',
                  colSpan: 6,
                  alignment: 'center',
                  bold: true,
                  margin: [0, 5, 0, 5],
                },
              ],

              //ROW 2
              [
                {
                  text: 'Nombres y Apellidos:\n' + this.madeByName,
                  colSpan: 6,
                  alignment: 'left',
                  margin: [0, 5, 0, 5],
                },
                '',
                '',
                '',
                '',
                '',
                {
                  text: 'Nombres y Apellidos:\n' + this.approvedByName,
                  colSpan: 6,
                  alignment: 'left',
                  margin: [0, 5, 0, 5],
                },
              ],

              //ROW 3
              [
                {
                  text: 'Cargo: ' + this.madeByPosition,
                  colSpan: 6,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                '',
                {
                  text: 'Cargo: ' + this.approvedByPosition,
                  colSpan: 6,
                  alignment: 'left',
                },
              ],

              //ROW 4
              [
                {
                  text: 'Firma y Cuño: ',
                  colSpan: 6,
                  alignment: 'left',
                },
                '',
                '',
                '',
                '',
                '',
                {
                  text: 'Firma y Cuño: ',
                  colSpan: 6,
                  alignment: 'left',
                },
              ],
            ],
          },
          //HEADER TABLE LAYOUT
          layout: {
            hLineWidth: function (i: number, node: any) {
              return 1;
            },
            vLineWidth: function (i: number, node: any) {
              return 1;
            },
          },
        },

        //GENERAL DATA TABLE
        {
          table: {
            widths: Array(12).fill('*'), //12 Columns
            body: [
              //ROW 1
              [
                {
                  text: 'Resolución No. ',
                  colSpan: 12,
                  alignment: 'left',
                  bold: true,
                  decoration: 'underline',
                  margin: [0, 10, 0, 0],
                },
              ],

              //ROW 2
              [
                {
                  text: 'Modelo: Baja 1 ',
                  colSpan: 12,
                  alignment: 'left',
                  bold: true,
                  decoration: 'underline',
                  margin: [0, 10, 0, 0],
                },
              ],

              //ROW 3
              [
                {
                  text: [
                    {
                      text:
                        'EMPRESA: ' +
                        this.equipmentLegalPerson +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ',
                      margin: [0, 0, 20, 0],
                    },
                    {
                      text:
                        'CÓDIGO: ' +
                        this.equipmentLegalPersonCode +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ' +
                        '     ',
                      margin: [0, 0, 20, 0],
                    },
                    {
                      text: 'PROVINCIA: ' + this.equipmentLocation,
                    },
                  ],
                  colSpan: 12,
                  alignment: 'left',
                  margin: [0, 10, 0, 10],
                },
              ],

              //ROW 4
              [
                {
                  text: 'DATOS DEL EQUIPO:',
                  colSpan: 12,
                  alignment: 'left',
                  bold: true,
                  decoration: 'underline',
                  margin: [0, 10, 0, 10],
                },
              ],

              //ROW 5
              [
                {
                  text: [
                    {
                      text:
                        'TIPO: ' +
                        this.equipmentType +
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ', //10 spaces between words
                    },
                    {
                      text:
                        'PAÍS: ' +
                        this.equipmentCountry +
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ', //10 spaces between words
                    },
                    {
                      text:
                        'MARCA: ' +
                        this.equipmentBrand +
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ', //10 spaces between words
                    },
                    {
                      text: 'MODELO: ' + this.equipmentModel,
                    },
                  ],
                  colSpan: 12,
                  alignment: 'left',
                },
              ],

              //ROW 6
              [
                {
                  text: [
                    {
                      text:
                        'SERIE: ' +
                        this.equipmentSNumber +
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ', //10 spaces between words
                    },
                    {
                      text:
                        'AÑO DE FABRICACIÓN: ' +
                        this.equipmentManofacturedYear +
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ', //10 spaces between words
                    },
                    {
                      text:
                        'CHAPA DE CRICULACIÓN: ' +
                        this.equipmentTuition +
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ', //10 spaces between words
                    },
                  ],
                  colSpan: 12,
                  alignment: 'left',
                },
              ],

              //ROW 7
              [
                {
                  columns: [
                    {
                      text: 'SIGLA ALFABÉTICA: ',
                      alignment: 'left',
                    },
                    {
                      text: 'No. INVENTARIO: ' + this.equipmentInventary,
                      alignment: 'right',
                      margin: [0, 0, 420, 0],
                    },
                  ],
                  colSpan: 12,
                  margin: [0, 0, 0, 10],
                },
              ],

              //ROW 8
              [
                {
                  text: [
                    {
                      text:
                        'PRECIO INICIAL: ' +
                        this.equipmentInitialValue +
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ' + //10 spaces between words
                        '          ', //10 spaces between words
                    },
                    {
                      text: 'VALOR RESIDUAL: ',
                    },
                  ],
                  colSpan: 12,
                  alignment: 'left',
                },
              ],

              //ROW 9
              [
                {
                  text:
                    'CANTIDAD REP. GRALES EFECTUADAS: ' + this.repairsNumber,
                  colSpan: 12,
                  alignment: 'left',
                },
              ],

              //ROW 10
              [
                {
                  text: 'FECHA DE PARALIZACIÓN : ' + this.stoppageDate,
                  colSpan: 12,
                  alignment: 'left',
                },
              ],

              //ROW 11
              [
                {
                  text:
                    'COSTO ESTIMADO DE LA REPARACIÓN: ' +
                    this.estimatedRepairCost,
                  colSpan: 12,
                  alignment: 'left',
                },
              ],

              //ROW 12
              [
                {
                  text: 'EVALUACIÓN TÉCNICA:',
                  colSpan: 12,
                  alignment: 'left',
                  bold: true,
                  margin: [0, 10, 0, 0],
                },
              ],

              //ROW 13
              [
                {
                  text: this.techEvaluation,
                  colSpan: 12,
                  alignment: 'left',
                  margin: [15, 0, 0, 10],
                },
              ],

              //ROW 14
              [
                {
                  text: 'EVALUACIÓN ECONÓMICA:',
                  colSpan: 12,
                  alignment: 'left',
                  bold: true,
                  margin: [0, 10, 0, 0],
                },
              ],

              //ROW 15
              [
                {
                  text: this.economicEvaluation,
                  colSpan: 12,
                  alignment: 'left',
                  margin: [15, 0, 0, 10],
                },
              ],

              //ROW 16
              [
                {
                  text: 'CONSLUSIONES DE LA COMISIÓN:',
                  colSpan: 12,
                  alignment: 'left',
                  bold: true,
                  decoration: 'underline',
                  margin: [0, 10, 0, 0],
                },
              ],

              //ROW 17
              [
                {
                  text: this.commissionConclusions,
                  colSpan: 12,
                  alignment: 'left',
                  margin: [15, 0, 0, 10],
                },
              ],

              //ROW 18
              [
                {
                  text: [
                    { text: 'DESTINO: ', bold: true },
                    { text: this.commissionConclusions },
                  ],

                  colSpan: 12,
                  alignment: 'left',
                  margin: [0, 0, 0, 10],
                },
              ],

              //ROW 19
              [
                {
                  text: 'NIVEL DE APROBACIÓN: ',
                  colSpan: 12,
                  alignment: 'left',
                  bold: true,
                  margin: [0, 0, 0, 10],
                },
              ],

              // ROW 20
              [
                {
                  columns: [
                    {
                      text:
                        'PRESIDENTE COMISIÓN EMPRESARIAL: ' +
                        this.commissionPresident,
                      alignment: 'left',
                    },
                    {
                      text: this.commissionPresidentDate,
                      alignment: 'right',
                      margin: [0, 0, 200, 0],
                    },
                  ],
                  colSpan: 12,
                  margin: [0, 0, 0, 10],
                },
              ],

              // ROW 21
              [
                {
                  columns: [
                    {
                      text:
                        'DIRECTOR GRAL EMPRESARIAL: ' + this.generalDirector,
                      alignment: 'left',
                    },
                    {
                      text: this.generalDirectorDate,
                      alignment: 'right',
                      margin: [0, 0, 200, 0],
                    },
                  ],
                  colSpan: 12,
                  margin: [0, 0, 0, 10],
                },
              ],

              // ROW 22
              [
                {
                  columns: [
                    {
                      text: 'DIRECTOR ECONÓMICO: ' + this.economicDirector,
                      alignment: 'left',
                    },
                    {
                      text: this.economicDirectorDate,
                      alignment: 'right',
                      margin: [0, 0, 200, 0],
                    },
                  ],
                  colSpan: 12,
                  margin: [0, 0, 0, 10],
                },
              ],

              // ROW 23
              [
                {
                  columns: [
                    {
                      text: 'DIRECTOR DE EQUIPOS: ' + this.equipmentDirector,
                      alignment: 'left',
                    },
                    {
                      text: this.equipmentDirectorDate,
                      alignment: 'right',
                      margin: [0, 0, 200, 0],
                    },
                  ],
                  colSpan: 12,
                  margin: [0, 0, 0, 10],
                },
              ],

              // ROW 23
              [
                {
                  columns: [
                    {
                      text:
                        'DIRECTOR ENTIDAD REPARADORA: ' +
                        this.reparationEntityDirector,
                      alignment: 'left',
                    },
                    {
                      text: this.reparationEntityDirectorDate,
                      alignment: 'right',
                      margin: [0, 0, 200, 0],
                    },
                  ],
                  colSpan: 12,
                  margin: [0, 0, 0, 10],
                },
              ],

              // ROW 24
              [
                {
                  text: 'ESTADO TÉCNICO DEL EQUIPO',
                  alignment: 'left',
                  decoration: 'underline',
                  bold: true,
                  colSpan: 12,
                  margin: [0, 0, 0, 5],
                },
              ],
            ],
          },
          //GENERAL DATA TABLE LAYOUT
          layout: {
            hLineWidth: function (i, node) {
              return 0; // Sin líneas horizontales
            },
            vLineWidth: function (i, node) {
              return 0; // Sin líneas verticales
            },
          },
        },

        //EQUIPMENT COMPONENTS TABLE
        {
          table: {
            widths: Array(12).fill('*'),
            body: [
              // ROW 1 (LEYEND)
              [
                {
                  text: 'COMPONENTE',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  text: 'ROTO',
                  colSpan: 1,
                  alignment: 'center',
                },
                {
                  text: 'FALTA',
                  colSpan: 1,
                  alignment: 'center',
                },
                {
                  text: 'INCOMP',
                  colSpan: 1,
                  alignment: 'center',
                },
                {
                  text: 'EMP',
                  colSpan: 1,
                  alignment: 'center',
                },
                {
                  text: 'NO',
                  colSpan: 1,
                  alignment: 'center',
                },
                {
                  text: 'yyyyy',
                  colSpan: 1,
                  alignment: 'center',
                },
                {
                  text: '|||||||||/*/*/*',
                  colSpan: 1,
                  alignment: 'center',
                },
                {
                  text: '/**/*/*/*',
                  colSpan: 1,
                  alignment: 'center',
                },
              ],

              // ROW CABINA O CASETA
              [
                {
                  text: 'CABINA O CASETA',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW CARETA
              [
                {
                  text: 'CARETA',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW GUARDAFANGOS
              [
                {
                  text: 'GUARDAFANGOS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW FAROLES
              [
                {
                  text: 'FAROLES',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW PARABRISAS
              [
                {
                  text: 'PARABRISAS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW PUERTAS
              [
                {
                  text: 'PUERTAS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW CRISTALES
              [
                {
                  text: 'CRISTALES',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW ASIENTOS
              [
                {
                  text: 'ASIENTOS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW VOLANTES DE DIRECCIÓN'
              [
                {
                  text: 'VOLANTES DE DIRECCIÓN',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW PALANCA O PEDALES
              [
                {
                  text: 'PALANCA O PEDALES',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW INSTRUMENTOS DE CONTROL
              [
                {
                  text: 'INSTRUMENTOS DE CONTROL',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW DEFENSA
              [
                {
                  text: 'DEFENSA',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW MOTOR PRINC. DE COMB.
              [
                {
                  text: 'MOTOR PRINC. DE COMB.',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW MOTOR AXU. DE COMB.
              [
                {
                  text: 'MOTOR AXU. DE COMB.',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW RADIADOR
              [
                {
                  text: 'RADIADOR',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW BOMBA DE AGUA
              [
                {
                  text: 'BOMBA DE AGUA',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW CARBURADOR
              [
                {
                  text: 'CARBURADOR',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW BOMBA DE GASOLINA
              [
                {
                  text: 'BOMBA DE GASOLINA',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW BOMA DE INYECCIÓN COMBUST.
              [
                {
                  text: 'BOMA DE INYECCIÓN COMBUST.',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW INYECTORES
              [
                {
                  text: 'INYECTORES',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW TANQUE COMBUSTIBLE
              [
                {
                  text: 'TANQUE COMBUSTIBLE',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW PURIFICADOR DE AIRE
              [
                {
                  text: 'PURIFICADOR DE AIRE',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW MOTOR DE ARRANQUE ELEC.
              [
                {
                  text: 'MOTOR DE ARRANQUE ELEC.',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW DISTR. ENCENDIDO
              [
                {
                  text: 'DISTR. ENCENDIDO',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW DINAMO O ALTERNADOR
              [
                {
                  text: 'DINAMO O ALTERNADOR',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW REGULADOR DE VOLTAJE
              [
                {
                  text: 'REGULADOR DE VOLTAJE',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW EMRAGUE CENTRAL
              [
                {
                  text: 'EMRAGUE CENTRAL',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW CONVERTIDOR DE TORQUE
              [
                {
                  text: 'CONVERTIDOR DE TORQUE',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW CAJA DE VELOCIDAD
              [
                {
                  text: 'CAJA DE VELOCIDAD',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW PUENTE DELANTERO
              [
                {
                  text: 'PUENTE DELANTERO',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW PUENTE TRASERO
              [
                {
                  text: 'PUENTE TRASERO',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW NEUMÁTICOS EN USO
              [
                {
                  text: 'NEUMÁTICOS EN USO',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW LLANTAS
              [
                {
                  text: 'LLANTAS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW ESTERAS
              [
                {
                  text: 'ESTERAS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW RUEDA GUÍA
              [
                {
                  text: 'RUEDA GUÍA',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW RODILLOS SUP. E INF.
              [
                {
                  text: 'RODILLOS SUP. E INF.',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW SPROCK (CATALINA ESTERAS)
              [
                {
                  text: 'SPROCK (CATALINA ESTERAS)',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW EMBRAGUE DE DIRECCIÓN
              [
                {
                  text: 'EMBRAGUE DE DIRECCIÓN',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW REDUCTORES FINALES
              [
                {
                  text: 'REDUCTORES FINALES',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW BOMBA HIDRÁULICA
              [
                {
                  text: 'BOMBA HIDRÁULICA',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW MOTOR HIDRAÚLICO
              [
                {
                  text: 'MOTOR HIDRAÚLICO',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW DISTR. HIDRAÚLICO
              [
                {
                  text: 'DISTR. HIDRAÚLICO',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW CILINDROS HIDRAÚLICOS
              [
                {
                  text: 'CILINDROS HIDRAÚLICOS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW WINCHES O DROMOS
              [
                {
                  text: 'WINCHES O DROMOS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW COMPRESOR
              [
                {
                  text: 'COMPRESOR',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW MOTORES ELÉCTRICOS
              [
                {
                  text: 'MOTORES ELÉCTRICOS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW GENERADOR EÉCTRICO
              [
                {
                  text: 'GENERADOR EÉCTRICO',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW ADITAMENTOS DE TRABAJO
              [
                {
                  text: 'ADITAMENTOS DE TRABAJO',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW OTROS
              [
                {
                  text: 'OTROS',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],

              // ROW BOBINA DE INCENDIO
              [
                {
                  text: 'BOBINA DE INCENDIO',
                  colSpan: 3,
                  alignment: 'left',
                },
                '',
                '',
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },

                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      color: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
                {
                  canvas: [
                    {
                      type: 'ellipse',
                      x: 40, // Ajusta la posición horizontal (revisar según el ancho de la celda)
                      y: 5, // Ajusta la posición vertical
                      r1: 6,
                      r2: 6,
                      lineColor: 'black',
                    },
                  ],
                  colSpan: 1, // Si aplica a una celda en tabla
                  margin: [0, 5, 0, 5], // Ayuda a ajustar posiciones adicionales
                },
              ],
            ],
          },

          //EQUIPMENT COMPONENT TABLE LAYOUT
          layout: {
            hLineWidth: function (i: number, node: any) {
              return 1;
            },
            vLineWidth: function (i: number, node: any) {
              return 1;
            },
          },
        },
        //END OF CONTENT
      ],

      //GENERAL STYLES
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
