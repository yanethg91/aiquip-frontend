import { Component, OnInit } from '@angular/core';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  EQUIPMENT_PARTIAL_ROW,
  EQUIPMENT_PARTIAL_ROW_CALC,
  EQUIPMENT_TABLE_FIELDS,
  EQUIPMENT_TOTAL_ROW_CALC,
} from '@feature/components/reports/report-equipment-without-serial-number/auxiliar/report-equipment-without-serial-number.auxiliar';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-equipment-without-serial-number/auxiliar/report-equipment-without-serial-number.config';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import { IReportEquipmentWithoutSerialNumber } from '@feature/components/reports/report-equipment-without-serial-number/auxiliar/report-equipment-without-serial-number.interface';
import { ReportEquipmentWithoutSerialNumberService } from '@feature/components/reports/report-equipment-without-serial-number/report-equipment-without-serial-number.service';
import { ActivatedRoute } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit {
  fechaActual: Date;
  fechaFormateada: string;

  lastValueInTable = new Set<string>();

  tableFields: ITableFields[] = EQUIPMENT_TABLE_FIELDS;

  tableTotal: ITablePartial[] = EQUIPMENT_PARTIAL_ROW;

  tableConfig: Partial<ITableSettings> = EQUIPMENT_TABLE_CONFIG;

  data: ITableDataInterface = {
    data: [],
  };

  private transferData: IDataTransferInterface | null = null;

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
      this.data.data as IReportEquipmentWithoutSerialNumber[],
    ),
    tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
      this.data.data as IReportEquipmentWithoutSerialNumber[],
    ),
  };

  constructor(
    private readonly reportService: ReportEquipmentWithoutSerialNumberService,
    private readonly activatedRoute: ActivatedRoute,
    private reportsExportService: ReportsExportService,
  ) {
    this.fechaActual = new Date();
    this.fechaFormateada = this.fechaActual.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });

    // this.reportService.findAllPagination(0, -1).subscribe((data) => {
    //   for (const mydata of data.items) {
    //     const existingIndex = this.data.data.findIndex(
    //       (item: any) => item.code === mydata.classifier.code,
    //     );
    //
    //     if (existingIndex !== -1) {
    //       this.data.data[existingIndex].count++;
    //     } else {
    //       this.data.data.push({
    //         legalPerson: mydata.legalPerson.name,
    //         code: `${mydata.classifier.code} / ${mydata.classifier.equipmentType.name}`,
    //         initials: mydata.classifier.equipmentType.initials,
    //         country: mydata.classifier.country.name,
    //         brand: mydata.classifier.brand.name,
    //         model: mydata.classifier.model.name,
    //         currentSituation: mydata.currentSituation.name,
    //         technicalState: mydata.technicalState.name,
    //         count: 1,
    //       });
    //     }
    //   }
    //   this.partial = {
    //     totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
    //       this.data.data as IReportEquipmentWithoutSerialNumber[],
    //     ),
    //     // Total Clacs Int table. Please use the same name as above and add Total at the end
    //     tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
    //       this.data.data as IReportEquipmentWithoutSerialNumber[],
    //     ),
    //   };
    // });
  }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTransfered: IDataTransferInterface = JSON.parse(data['state']);
      
      // Guardar los datos de transferencia para usar en la exportación
      this.transferData = dataTransfered;
      
      const page: IPaginateDTO = {
        skip: 0,
        take: -1,
      };
      return this.reportService
        .findAllPaginationByEntities(
          page,
          dataTransfered.legalPersonIds,
          dataTransfered.includeChilds,
        )
        .subscribe((data) => {
          for (const mydata of data.items) {
            const existingIndex = this.data.data.findIndex(
              (item: any) => item.code === mydata.classifier.code,
            );

            if (existingIndex !== -1) {
              this.data.data[existingIndex].count++;
            } else {
              this.data.data.push({
                legalPerson: mydata.legalPerson.name,
                code: `${mydata.classifier.code} / ${mydata.classifier.equipmentType.name}`,
                initials: mydata.classifier.equipmentType.initials,
                country: mydata.classifier.country.name,
                brand: mydata.classifier.brand.name,
                model: mydata.classifier.model.name,
                currentSituation: mydata.currentSituation.name,
                technicalState: mydata.technicalState.name,
                count: 1,
              });
            }
          }
          this.partial = {
            totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
              this.data.data as IReportEquipmentWithoutSerialNumber[],
            ),
            // Total Clacs Int table. Please use the same name as above and add Total at the end
            tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
              this.data.data as IReportEquipmentWithoutSerialNumber[],
            ),
          };
        });
    });
  }

  customHeader(index: number, data: any) {
    if (!this.lastValueInTable) {
      this.lastValueInTable = new Set<string>();
    }
    if (
      !this.lastValueInTable.has(
        data[EQUIPMENT_TABLE_CONFIG.groupByField!] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[EQUIPMENT_TABLE_CONFIG.groupByField!] as string,
      );
      return true;
    } else {
      return false;
    }
  }

  customTotal = (index: number, data: any) => {
    if (this.data.data[index + 1] == undefined) {
      return true;
    }
    if (
      this.data.data[index + 1][EQUIPMENT_TABLE_CONFIG.groupByField!] ==
      data[EQUIPMENT_TABLE_CONFIG.groupByField!]
    ) {
      return false;
    } else {
      return true;
    }
  };

  /**
   * Exporta el reporte actual a Excel
   */
  exportToExcel(): void {
    if (!this.transferData) {
      alert('No hay datos para exportar');
      return;
    }

    const reportData = {
      fileName: 'aiquip/equipos-sin-numero-serie.jasper',
      data: {
        legalPersonIds: this.transferData.legalPersonIds,
        includeChilds: this.transferData.includeChilds,
        fechaGeneracion: this.fechaFormateada,
      }
    };

    const filename = `equipos-sin-numero-serie-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
