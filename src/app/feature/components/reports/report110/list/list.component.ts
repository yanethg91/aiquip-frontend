import { Component } from '@angular/core';
import { ReportEquipmentsWithSameRegistrationService } from '@feature/components/reports/report110/report-equipments-with-same-registration.service';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import {
  EQUIPMENT_PARTIAL_ROW,
  EQUIPMENT_PARTIAL_ROW_CALC,
  EQUIPMENT_TABLE_FIELDS,
  EQUIPMENT_TOTAL_ROW_CALC,
} from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.auxiliar';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.config';
import { IEquipmentsWithSameRegistration } from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.interface';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  lastValueInTable = new Set<string>();
  tableFields: ITableFields[] = EQUIPMENT_TABLE_FIELDS;
  tableTotal: ITablePartial[] = EQUIPMENT_PARTIAL_ROW;
  tableConfig: Partial<ITableSettings> = EQUIPMENT_TABLE_CONFIG;
  data: ITableDataInterface = {
    data: [],
  };

  frequency: { [key: string]: number } = {};
  allData: IEquipmentsWithSameRegistration[] = [];

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
      this.data.data as IEquipmentsWithSameRegistration[],
    ),
    // Total Clacs Int table. Please use the same name as above and add Total at the end
    tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
      this.data.data as IEquipmentsWithSameRegistration[],
    ),
  };

  constructor(
    private readonly reportService: ReportEquipmentsWithSameRegistrationService,
  ) {
    this.reportService.findAllPagination(0, -1).subscribe((data) => {
      // data.items = EXAMPLE_DATA1;
      for (const datum of data.items) {
        if (this.frequency[datum.tuition]) {
          this.frequency[datum.tuition]++;
        } else {
          this.frequency[datum.tuition] = 1;
        }
        this.allData.push({
          tuition: datum.tuition,
          legalPerson: datum.legalPerson.name,
          count: 1,
        });
      }
      for (const elemen of this.allData) {
        if (this.frequency[elemen.tuition] > 1) {
          const existingIndex = this.data.data.findIndex(
            (item: any) =>
              item.legalPerson === elemen.legalPerson &&
              item.tuition === elemen.tuition,
          );

          if (existingIndex !== -1) {
            this.data.data[existingIndex].count++;
          } else {
            this.data.data.push({
              tuition: elemen.tuition,
              legalPerson: elemen.legalPerson,
              count: 1,
            });
          }
        }
      }
      this.partial = {
        totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
          this.data.data as IEquipmentsWithSameRegistration[],
        ),
        // Total Clacs Int table. Please use the same name as above and add Total at the end
        tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
          this.data.data as IEquipmentsWithSameRegistration[],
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
}
