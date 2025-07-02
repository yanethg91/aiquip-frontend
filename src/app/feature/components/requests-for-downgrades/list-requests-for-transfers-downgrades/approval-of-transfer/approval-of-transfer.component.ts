import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {
  APPROVAL_OF_TRANSFER_IMPORTS,
  APPROVAL_OF_TRANSFER_PROVIDERS,
} from './approval-of-transfer.component.dependencies';

import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { IRequestResumen } from './interfaces/approval-of-transfer.interfaces';
import { ICreateFormApprovalOfTransfer } from '@shared/interfaces/create-form-approval-of-transfer.interface';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { IPeople } from '@feature/components/people/interfaces/people.interface';
import { PeopleService } from '@feature/components/people/people.service';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { IDepreciationValues } from '@feature/components/equipment/interface/depreciation-values.interface';

//PDFMake
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { Content, TDocumentDefinitions } from 'pdfmake/interfaces';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';

@Component({
  selector: 'ai-approval-of-transfer',

  templateUrl: './approval-of-transfer.component.html',
  styleUrl: './approval-of-transfer.component.scss',
  standalone: true,
  imports: [APPROVAL_OF_TRANSFER_IMPORTS],
  providers: [APPROVAL_OF_TRANSFER_PROVIDERS],
})
export class ApprovalOfTransferComponent implements OnInit {
  //Form
  approvalOfTransferForm!: FormGroup;

  //Obj
  request: IRequestResumen = this.data[0];
  depreciationObj: IDepreciationValues = this.data[0].equipment.depreciation[0];

  //ChargaData
  applicantLegalPersonName!: string; //Nombre de la Entidad Solicitante
  applicantLegalPersonCode!: string; //Código de la Entidad Solicitante
  equipmentInvNo!: number; //Número de inventario del equipo
  equipmentType!: string; //Tipo de equipo
  equipmentTechState!: string; //Estado técnico del equipo
  bookValue!: string; //Seg Libro
  accumulatedDepreciation!: string; //Depreciacion
  repair!: string; //Reparacion
  residualValue!: string; //Residual

  //LegalPerson AutoComplete-DataSource
  personPositionDataSource: IDatasourceAC<IPaginateOutDTO<IPeople>> | undefined;

  personPositionFields = ['personPosition.name'];
  personPositionCurrentValue = '';

  //Msgs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  //Data To Save
  deliverPersonName: string = ''; //Nombre de la persona que entrega
  receivePersonName: string = ''; //Cargp de la persona que entrega
  deliverPersonPosition: string = ''; //Nombre de la persona que recibe
  receivePersonPosition: string = ''; //Cargp de la persona que recibe
  backedByName: string = ''; //Nombre de la persona que avala

  //Constructor
  constructor(
    public dialogRef: MatDialogRef<ICreateFormApprovalOfTransfer>,
    public dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA)
    public data: any,
    private personPositionService: PeopleService,
    private snackBarService: SnackBarService,
  ) {
    this.approvalOfTransferForm = new FormGroup<ICreateFormApprovalOfTransfer>({
      deliverAttendantName: new FormControl('', {
        validators: [Validators.required],
      }),
      receiveAttendantName: new FormControl('', {
        validators: [Validators.required],
      }),
      backedBy: new FormControl('', {
        validators: [Validators.required],
      }),
    });
  }

  ngOnInit() {
    console.log(this.request.equipment);
    console.log('depreciationObj', this.depreciationObj);

    this.loadPersonPosition();
    this.applicantLegalPersonName = this.request.issuingLegalPerson.name;
    this.applicantLegalPersonCode =
      this.request.issuingLegalPerson.registryCode;
    this.equipmentInvNo = this.request.equipment.noInventary;
    this.equipmentType = this.request.equipment.classifier.equipmentType.name;
    this.equipmentTechState = this.request.equipment.technicalState.name;
    this.bookValue = (this.depreciationObj.bookValue || 0).toString();
    this.accumulatedDepreciation = (
      this.depreciationObj.accumulatedDepreciation || 0
    ).toFixed(2);

    this.residualValue = (this.depreciationObj.residualValue || 0).toString();
    this.repair = this.request.capRepair.toString();
  }

  //Inicio del AutoComplete de las personas y cargos
  loadPersonPosition() {
    this.personPositionDataSource = {
      load: (options: IPaginateDTO) => {
        return this.personPositionService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  personPositionShowExpression(personPosition: IPeople): string {
    if (!personPosition) return '';
    return `${personPosition?.name}`;
  }
  //Fin del AutoComplete de las personas y cargos

  //Funciones onChange
  onPersonPositionAutoSelected1(selectedObj: any) {
    this.deliverPersonName = selectedObj.name;
    this.deliverPersonPosition = selectedObj.position;
  }

  onPersonPositionAutoSelected2(selectedObj: any) {
    this.receivePersonName = selectedObj.name;
    this.receivePersonPosition = selectedObj.position;
  }

  onPersonPositionAutoSelected3(selectedObj: any) {
    this.backedByName = selectedObj.name;
  }

  //Cancel
  cancel(): void {
    this.dialogRef.close(false);
  }

  //Imprimir y descargar
  // print() {
  //   const docDefinition = {
  //     pageSize: 'A3' as PageSize,

  //     content: [
  //       // 🟦 Sección: Título + Línea
  //       {
  //         text: 'Anexo de aprobación de traslado',
  //         style: 'header',
  //         margin: [0, 0, 0, 5],
  //       },
  //       {
  //         canvas: [
  //           {
  //             type: 'line',
  //             x1: 0,
  //             y1: 0,
  //             x2: 800,
  //             y2: 0,
  //             lineWidth: 1,
  //             lineColor: 'black',
  //           },
  //         ],
  //         margin: [0, 0, 0, 10],
  //       },
  //       {
  //         table: {
  //           headerRows: 1,
  //           widths: ['*', '*', '*', '*', '*', '*', '*', '*'],
  //           body: [
  //             //GENERAL
  //             [
  //               {
  //                 text: 'MINISTERIO DE LA CONSTRUCCIÓN',
  //                 colSpan: 3,
  //                 alignment: 'center',
  //                 margin: [0, 10, 0, 10],
  //                 bold: true,
  //               },
  //               {},
  //               {},
  //               {
  //                 text: 'INVENTARIO DE EQUIPOS',
  //                 colSpan: 3,
  //                 alignment: 'center',
  //                 margin: [0, 10, 0, 10],
  //                 bold: true,
  //               },
  //               {},
  //               {},
  //               {
  //                 text: 'FECHA',
  //                 colSpan: 2,
  //                 alignment: 'center',
  //                 margin: [0, 10, 0, 10],
  //                 bold: true,
  //               },
  //               {},
  //             ],
  //           ],
  //         },
  //         layout: {
  //           hLineWidth: function (i: number, node: any) {
  //             return 1;
  //           },
  //           vLineWidth: function (i: number, node: any) {
  //             return 1;
  //           },
  //         },
  //       },
  //     ],
  //     styles: {
  //       header: {
  //         fontSize: 18,
  //         bold: true,
  //       },
  //     },
  //   };
  //   pdfMake.vfs = pdfFonts.pdfMake.vfs;
  //   pdfMake.createPdf(docDefinition).open();
  // }

  print() {
    // Validar formulario completado para impresión
    if (this.approvalOfTransferForm.valid) {
      // Encabezado
      const headerContent: Content[] = [
        {
          text: 'Anexo Aprobación de traslado',
          style: 'header',
          margin: [0, 0, 0, 5], // Ajustamos margen inferior
        },
        {
          canvas: [
            {
              type: 'line',
              x1: 0,
              y1: 0,
              x2: 750, // Puedes ajustar este valor para cambiar el largo de la línea
              y2: 0,
              lineWidth: 1,
              lineColor: 'black',
            },
          ],
          margin: [0, 0, 0, 10], // Espacio entre la línea y el siguiente bloque
        },
      ];

      // Bloque inicial
      const initialBlockContent: Content[] = [
        {
          table: {
            widths: ['70%', '30%'],
            body: [
              // Fila 1
              [
                { text: 'MICONS', alignment: 'left', bold: true },
                {
                  text: 'Resolución:',
                  alignment: 'right',
                  margin: [0, 0, 40, 0],
                  bold: true,
                },
              ],
              // Fila 2
              [
                {
                  text: 'DIRECCIÓN DE EQUIPOS',
                  colSpan: 2,
                  alignment: 'left',
                  bold: true,
                },
                {},
              ],
              // Fila 3
              [
                {
                  text: 'ANEXO APROBACIÓN DE TRASLADO',
                  colSpan: 2,
                  alignment: 'right',
                  margin: [0, 10, 80, 10],
                  bold: true,
                },
                {},
              ],
              // Fila 4
              [
                {
                  text: 'ENTIDAD SOLICITANTE: ' + this.applicantLegalPersonName,
                  alignment: 'left',
                },
                {
                  text: 'Código: ' + this.applicantLegalPersonCode,
                  alignment: 'right',
                  margin: [0, 0, 40, 0],
                },
              ],
            ],
          },
          layout: 'noBorders',
          margin: [0, 10, 0, 10],
        },
      ];

      // Tabla central
      const tableContent: Content[] = [
        {
          // width: '100%',
          table: {
            widths: ['12%', '28%', '10%', '15%', '10%', '10%', '15%'],
            body: [
              [
                {
                  text: 'No. Inventario',
                  rowSpan: 2,
                  bold: true,
                  alignment: 'center',
                  margin: [0, 12, 0, 0], // simula centrado vertical
                },
                {
                  text: 'Descripción detallada',
                  bold: true,
                  alignment: 'center',
                },
                { text: 'Valor', colSpan: 4, bold: true, alignment: 'center' },
                {},
                {},
                {},
                {
                  text: 'Estado técnico',
                  rowSpan: 2,
                  bold: true,
                  alignment: 'center',
                  margin: [0, 12, 0, 0], // idem
                },
              ],
              [
                {}, // rowSpan
                { text: 'MEDIO BÁSICO', alignment: 'center' },
                { text: 'SEG. LIBRO', alignment: 'center' },
                { text: 'DEPRECIACIÓN', alignment: 'center' },
                { text: 'REPARAC.', alignment: 'center' },
                { text: 'RESIDUAL', alignment: 'center' },
                {}, // rowSpan
              ],
              [
                { text: this.equipmentInvNo, alignment: 'center' },
                { text: this.equipmentType, alignment: 'center' },
                { text: this.bookValue, alignment: 'center' },
                { text: this.accumulatedDepreciation, alignment: 'center' },
                { text: this.repair, alignment: 'center' },
                { text: this.residualValue, alignment: 'center' },
                { text: this.equipmentTechState, alignment: 'center' },
              ],
            ],
          },
          layout: 'grid',
          margin: [0, 0, 0, 10],
        },
      ];

      // Bloque final
      const footerContent: Content[] = [
        {
          table: {
            widths: ['33%', '34%', '33%'],
            body: [
              //Nombres
              [
                {
                  text: 'Entidad que entrega:',
                  alignment: 'left',
                  bold: true,
                },
                {
                  text: 'Entidad que recibe:',
                  alignment: 'center',
                  bold: true,
                },
                {
                  text: 'Avalado por:',
                  alignment: 'left',
                  bold: true,
                  margin: [70, 0, 0, 0],
                },
              ],
              [
                {
                  text: this.deliverPersonName,
                  alignment: 'left',
                },
                {
                  text: this.receivePersonName,
                  alignment: 'center',
                },
                {
                  text: this.backedByName,
                  alignment: 'left',
                  margin: [70, 0, 0, 0],
                },
              ],
              //Cargos
              [
                {
                  text: 'Cargo:',
                  alignment: 'left',
                  bold: true,
                  margin: [0, 20, 0, 0],
                },
                {
                  text: 'Cargo:',
                  alignment: 'center',
                  bold: true,
                  margin: [0, 20, 0, 0],
                },
                {},
              ],
              [
                {
                  text: this.deliverPersonPosition,
                  alignment: 'left',
                },
                {
                  text: this.receivePersonPosition,
                  alignment: 'center',
                },
                {},
              ],
              //Firmas y cuños
              [
                {
                  text: 'Firma:',
                  alignment: 'left',
                  bold: true,
                  margin: [0, 20, 0, 0],
                },
                {
                  text: 'Firma:',
                  alignment: 'center',
                  bold: true,
                  margin: [0, 20, 0, 0],
                },
                {
                  text: 'Firma:',
                  alignment: 'left',
                  bold: true,
                  margin: [70, 20, 0, 0],
                },
              ],
              [
                {
                  text: 'Cuño:',
                  alignment: 'left',
                  bold: true,
                  margin: [0, 5, 0, 0],
                },
                {
                  text: 'Cuño:',
                  alignment: 'center',
                  bold: true,
                  margin: [0, 5, 0, 0],
                },
                {
                  text: 'Cuño:',
                  alignment: 'left',
                  bold: true,
                  margin: [70, 5, 0, 0],
                },
              ],
            ],
          },
          layout: 'noBorders', // opcional, para quitar bordes de la tabla
        },
      ];

      // Ensamblar el content en el orden deseado
      const content: Content[] = [
        ...headerContent,
        ...initialBlockContent,
        ...tableContent,
        ...footerContent,
      ];

      // Definicion del doc
      const docDefinition: TDocumentDefinitions = {
        pageSize: 'A3',
        content,
        styles: {
          header: {
            fontSize: 14,
            bold: true,
          },
        },
      };

      // Abrir el pdf
      pdfMake.vfs = pdfFonts.pdfMake.vfs;
      pdfMake.createPdf(docDefinition).open();
    } else {
      // lol
      this.snackBarService?.openSnackBar(
        'Complete el anexo antes de imprimir o descargar',
        'error',
      );
    }
  }
}
