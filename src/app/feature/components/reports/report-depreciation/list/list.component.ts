import { Component, OnInit } from '@angular/core';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  DEPRECIATION_PARTIAL_ROW,
  DEPRECIATION_PARTIAL_ROW_CALC,
  DEPRECIATION_TABLE_FIELDS,
  DEPRECIATION_TOTAL_ROW_CALC,
} from '@feature/components/reports/report-depreciation/auxiliar/depreciation.auxiliar';
import { DEPRECIATION_TABLE_CONFIG } from '@feature/components/reports/report-depreciation/auxiliar/depreciation.config';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import { IDepreciationInterface } from '@feature/components/reports/report-depreciation/auxiliar/depreciation.interface';
import { ReportDepreciationService } from '@feature/components/reports/report-depreciation/report-depreciation.service';
import { ActivatedRoute } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';

@Component({
  selector: 'ai-list-depreciation',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent implements OnInit {
  lastValueInTable = new Set<string>();
  tableFields: ITableFields[] = DEPRECIATION_TABLE_FIELDS;
  tableTotal: ITablePartial[] = DEPRECIATION_PARTIAL_ROW;
  tableConfig: Partial<ITableSettings> = DEPRECIATION_TABLE_CONFIG;

  currentDate: Date;
  formattedCurrentDate: string;

  data: ITableDataInterface = {
    data: [],
  };

  partial: ITablePartialCalc = {
    totalPartial: DEPRECIATION_PARTIAL_ROW_CALC(
      this.data.data as IDepreciationInterface[],
    ),
    tableTotal: DEPRECIATION_TOTAL_ROW_CALC(
      this.data.data as IDepreciationInterface[],
    ),
  };

  constructor(
    private readonly reportService: ReportDepreciationService,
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
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTransfered: IDataTransferInterface = JSON.parse(data['state']);
      const page: IPaginateDTO = {
        skip: 0,
        take: -1,
      };
      return this.reportService
        .findAllPagination(
          page,
          dataTransfered.legalPersonIds,
          dataTransfered.includeChilds,
        )
        .subscribe((data) => {
          console.log('Depreciaciones: ', data);
          for (const dataum of data.items) {
            this.data.data.push({
              noInventory: dataum.equipment.noInventary,
              brand: dataum.equipment.classifier.brand.name,
              model: dataum.equipment.classifier.model.name,
              equipmentType: dataum.equipment.classifier.equipmentType.name,
              initialValue: dataum.initialValue,
              bookValue: dataum.bookValue,
              rateDepreciation: dataum.rateDepreciation,
              accumulatedDepreciation: dataum.accumulatedDepreciation,
              residualValue: dataum.residualValue,
            });
          }

          if (this.data.data.length === 0) {
            this.data.data.push({
              noInventory: 'Sin datos',
              brand: 'Sin datos',
              model: 'Sin datos',
              equipmentType: 'Sin datos',
              initialValue: 'Sin datos',
              bookValue: 'Sin datos',
              rateDepreciation: 'Sin datos',
              accumulatedDepreciation: 'Sin datos',
              residualValue: 'Sin datos',
            });
          }

          this.partial = {
            totalPartial: DEPRECIATION_PARTIAL_ROW_CALC(
              this.data.data as IDepreciationInterface[],
            ),
            tableTotal: DEPRECIATION_TOTAL_ROW_CALC(
              this.data.data as IDepreciationInterface[],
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
        data[DEPRECIATION_TABLE_CONFIG.groupByField!] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[DEPRECIATION_TABLE_CONFIG.groupByField!] as string,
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
      this.data.data[index + 1][DEPRECIATION_TABLE_CONFIG.groupByField!] ==
      data[DEPRECIATION_TABLE_CONFIG.groupByField!]
    ) {
      return false;
    } else {
      return true;
    }
  };
}
