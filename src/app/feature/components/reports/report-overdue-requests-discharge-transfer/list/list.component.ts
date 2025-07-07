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
import { IReportOverdueRequests } from '@feature/components/reports/report-overdue-requests-discharge-transfer/auxiliar/report-overdue-requests.interface';
import { ReportOverdueRequestsDischargeTransferService } from '@feature/components/reports/report-overdue-requests-discharge-transfer/report-overdue-requests-discharge-transfer.service';
import { ActivatedRoute } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';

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

  data: ITableDataInterface = {
    data: [],
  };

  partial: ITablePartialCalc = {
    totalPartial: REPORT_OVERDUE_REQUESTS_PARTIAL_ROW_CALC(
      this.data.data as IReportOverdueRequests[],
    ),
    tableTotal: REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC(
      this.data.data as IReportOverdueRequests[],
    ),
  };

  constructor(
    private readonly service: ReportOverdueRequestsDischargeTransferService,
    private readonly activatedRoute: ActivatedRoute,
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
    console.log('Do something...');
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTransfered: IDataTransferInterface = JSON.parse(data['state']);
      const page: IPaginateDTO = {
        skip: 0,
        take: -1,
      };

      return this.service
        .findAllPagination(
          page,
          dataTransfered.legalPersonIds,
          dataTransfered.includeChilds,
        )
        .subscribe((data) => {
          console.log('Resultado del backend: ', data);
          for (const item of data.items) {
            this.data.data.push({
              id: item.id,
              name: item.name,
              requestDate: item.requestDate,
              inventaryNUmber: item.inventaryNumber,
              requestType: item.requestType,
              state: item.state,
            });
          }

          if (this.data.data.length === 0) {
            this.data.data.push({
              id: 'Sin datos',
              name: 'Sin datos',
              requestDate: 'Sin datos',
              inventaryNUmber: 'Sin datos',
              requestType: 'Sin datos',
              state: 'Sin datos',
            });
          }

          this.partial = {
            totalPartial: REPORT_OVERDUE_REQUESTS_PARTIAL_ROW_CALC(
              this.data.data as IReportOverdueRequests[],
            ),
            tableTotal: REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC(
              this.data.data as IReportOverdueRequests[],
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
    if (this.data.data[index + 1] == undefined) {
      return true;
    }
    if (
      this.data.data[index + 1][
        REPORT_OVERDUE_REQUESTS_TABLE_CONFIG.groupByField!
      ] == data[REPORT_OVERDUE_REQUESTS_TABLE_CONFIG.groupByField!]
    ) {
      return false;
    } else {
      return true;
    }
  };
}
