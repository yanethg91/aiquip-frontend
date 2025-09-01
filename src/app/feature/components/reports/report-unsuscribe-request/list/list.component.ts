import { Component } from '@angular/core';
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
} from '@feature/components/reports/report-unsuscribe-request/auxiliar/report-unsuscribe-request.auxiliar';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-unsuscribe-request/auxiliar/report-unsuscribe-request.config';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import { IReportUnsuscribeRequest } from '@feature/components/reports/report-unsuscribe-request/auxiliar/report-unsuscribe-request.interface';
import { ReportUnsuscribeRequestService } from '@feature/components/reports/report-unsuscribe-request/report-unsuscribe-request.service';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  fechaActual: Date;
  fechaFormateada: string;

  lastValueInTable = new Set<string>();

  tableFields: ITableFields[] = EQUIPMENT_TABLE_FIELDS;

  tableTotal: ITablePartial[] = EQUIPMENT_PARTIAL_ROW;

  tableConfig: Partial<ITableSettings> = EQUIPMENT_TABLE_CONFIG;

  data: ITableDataInterface = {
    data: [],
  };

  private transferData: any = {};

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
      this.data.data as IReportUnsuscribeRequest[],
    ),
    tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
      this.data.data as IReportUnsuscribeRequest[],
    ),
  };

  constructor(
    private readonly reportService: ReportUnsuscribeRequestService,
    private reportsExportService: ReportsExportService,
  ) {
    this.fechaActual = new Date();
    this.fechaFormateada = this.fechaActual.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });

    this.reportService.findAllPagination(0, -1).subscribe((data) => {
      for (const mydata of data.items) {
        const existingIndex = this.data.data.findIndex(
          (item: any) => item.code === mydata.classifier.code,
        );

        if (existingIndex !== -1) {
          this.data.data[existingIndex].count++;
        } else {
          this.data.data.push({
            legalPerson: mydata.legalPerson.name,
            noInventary: mydata.noInventary,
            code: 'Sin datos',
            initials: mydata.classifier.equipmentType.initials,
            currentSituation: 'Sin datos',
            technicalState: mydata.technicalState.initials,
            count: 1,
          });
        }
      }
      this.partial = {
        totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
          this.data.data as IReportUnsuscribeRequest[],
        ),
        // Total Clacs Int table. Please use the same name as above and add Total at the end
        tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
          this.data.data as IReportUnsuscribeRequest[],
        ),
      };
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
    const reportData = {
      fileName: 'aiquip/solicitudes-baja.jasper',
      data: {
        fechaGeneracion: this.fechaFormateada,
        // Este reporte obtiene todos los datos sin parámetros específicos
      }
    };

    const filename = `solicitudes-baja-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
