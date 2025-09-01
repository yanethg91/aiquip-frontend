import { Component, OnInit } from '@angular/core';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  REPORT_OVERDUE_REQUESTS_PARTIAL_ROW,
  REPORT_OVERDUE_REQUESTS_PARTIAL_ROW_CALC,
  REPORT_OVERDUE_REQUESTS_TABLE_CONFIG,
  REPORT_OVERDUE_REQUESTS_TABLE_FIELDS,
  REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC,
} from '@feature/components/reports/report-overdue-requests-discharge-transfer/auxiliar/report-overdue-requests.auxiliar';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import {
  IReportOverdueRequests,
  IReportOverdueRequestsData,
} from '@feature/components/reports/report-overdue-requests-discharge-transfer/auxiliar/report-overdue-requests.interface';
import { ReportOverdueRequestsTransferService } from '@feature/components/reports/report-overdue-requests-discharge-transfer/report-overdue-requests-transfer.service';
import { ActivatedRoute } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { ReportOverdueRequestsDischargeService } from '@feature/components/reports/report-overdue-requests-discharge-transfer/report-overdue-requests-discharge.service';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-report-overdue-requests-discharge-transfer',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent implements OnInit {
  lastValueInTable = new Set<string>();

  tableFields: ITableFields[] = REPORT_OVERDUE_REQUESTS_TABLE_FIELDS;
  tableTotal: ITablePartial[] = REPORT_OVERDUE_REQUESTS_PARTIAL_ROW;
  tableConfig: Partial<ITableSettings> = REPORT_OVERDUE_REQUESTS_TABLE_CONFIG;

  currentDate: Date;
  formattedCurrentDate: string;

  dataTransfers: ITableDataInterface = {
    data: [],
  };

  dataDischarge: ITableDataInterface = {
    data: [],
  };

  private transferData: IDataTransferInterface | null = null;

  partial: ITablePartialCalc = {
    totalPartial: REPORT_OVERDUE_REQUESTS_PARTIAL_ROW_CALC(
      this.dataTransfers.data as IReportOverdueRequestsData[],
    ),
    tableTotal: REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC(
      this.dataTransfers.data as IReportOverdueRequestsData[],
    ),
  };

  partialDischarge: ITablePartialCalc = {
    totalPartial: REPORT_OVERDUE_REQUESTS_PARTIAL_ROW_CALC(
      this.dataDischarge.data as IReportOverdueRequestsData[],
    ),
    tableTotal: REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC(
      this.dataDischarge.data as IReportOverdueRequestsData[],
    ),
  };

  constructor(
    private readonly serviceTransfers: ReportOverdueRequestsTransferService,
    private readonly serviceDischarges: ReportOverdueRequestsDischargeService,
    private readonly activatedRoute: ActivatedRoute,
    private reportsExportService: ReportsExportService,
  ) {
    this.currentDate = new Date();
    this.formattedCurrentDate = this.currentDate.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });
  }

  ngOnInit(): void {
    this.fillTabDischargeRequests();
    this.fillTabTransferRequests();
  }

  fillTabTransferRequests() {
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTransfered: IDataTransferInterface = JSON.parse(data['state']);
      
      // Guardar los datos de transferencia para usar en la exportación
      this.transferData = dataTransfered;
      
      const page: IPaginateDTO = {
        skip: 0,
        take: -1,
      };

      return this.serviceTransfers
        .findAllPagination(
          page,
          dataTransfered.legalPersonIds,
          dataTransfered.includeChilds,
        )
        .subscribe((data) => {
          for (const item of data.items) {
            this.dataTransfers.data.push({
              id: item.id,
              requestDate: item.requestDate,
              issuingLegalPerson: item.issuingLegalPerson.name,
              technicalState: item.equipment.technicalState.initials,
              noInventory: item.equipment.noInventary,
            });
          }

          if (this.dataTransfers.data.length === 0) {
            this.dataTransfers.data.push({
              id: 'Sin datos',
              requestDate: 'Sin datos',
              issuingLegalPerson: 'Sin datos',
              technicalState: 'Sin datos',
              noInventory: 'Sin datos',
            });
          }

          this.partial = {
            totalPartial: REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC(
              this.dataTransfers.data as IReportOverdueRequestsData[],
            ),
            tableTotal: REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC(
              this.dataTransfers.data as IReportOverdueRequestsData[],
            ),
          };
        });
    });
  }

  fillTabDischargeRequests() {
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTransfered: IDataTransferInterface = JSON.parse(data['state']);
      const page: IPaginateDTO = {
        skip: 0,
        take: -1,
      };

      return this.serviceDischarges
        .findAllPagination(
          page,
          dataTransfered.legalPersonIds,
          dataTransfered.includeChilds,
        )
        .subscribe((data) => {
          for (const item of data.items) {
            this.dataDischarge.data.push({
              id: item.id,
              requestDate: item.requestDate,
              issuingLegalPerson: item.issuingLegalPerson.name,
              technicalState: item.equipment.technicalState.initials,
              noInventory: item.equipment.noInventary,
            });
          }

          if (this.dataDischarge.data.length === 0) {
            this.dataDischarge.data.push({
              id: 'Sin datos',
              requestDate: 'Sin datos',
              issuingLegalPerson: 'Sin datos',
              technicalState: 'Sin datos',
              noInventory: 'Sin datos',
            });
          }

          this.partialDischarge = {
            totalPartial: REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC(
              this.dataDischarge.data as IReportOverdueRequestsData[],
            ),
            tableTotal: REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC(
              this.dataDischarge.data as IReportOverdueRequestsData[],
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
        data[REPORT_OVERDUE_REQUESTS_TABLE_CONFIG.groupByField!] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[REPORT_OVERDUE_REQUESTS_TABLE_CONFIG.groupByField!] as string,
      );
      return true;
    } else {
      return false;
    }
  }

  customTotal = (index: number, data: any) => {
    if (this.dataTransfers.data[index + 1] == undefined) {
      return true;
    }
    if (
      this.dataTransfers.data[index + 1][
        REPORT_OVERDUE_REQUESTS_TABLE_CONFIG.groupByField!
      ] == data[REPORT_OVERDUE_REQUESTS_TABLE_CONFIG.groupByField!]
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
      fileName: 'aiquip/solicitudes-vencidas-descargo-traslado.jasper',
      data: {
        legalPersonIds: this.transferData.legalPersonIds,
        includeChilds: this.transferData.includeChilds,
        fechaGeneracion: this.formattedCurrentDate,
      }
    };

    const filename = `solicitudes-vencidas-descargo-traslado-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
