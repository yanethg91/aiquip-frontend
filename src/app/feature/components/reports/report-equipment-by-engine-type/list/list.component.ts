import { Component } from '@angular/core';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  EQUIPMENT_BY_ENGINE_TYPE_PARTIAL_ROW,
  EQUIPMENT_BY_ENGINE_TYPE_PARTIAL_ROW_CALC,
  EQUIPMENT_BY_ENGINE_TYPE_TABLE_FIELDS,
  EQUIPMENT_BY_ENGINE_TYPE_TOTAL_ROW_CALC,
} from '@feature/components/reports/report-equipment-by-engine-type/auxiliar/equipment-by-engine-type.auxiliar';
import { EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG } from '@feature/components/reports/report-equipment-by-engine-type/auxiliar/equipment-by-engine-type.config';
import { IEquipmentByEngineTypeInterface } from '@feature/components/reports/report-equipment-by-engine-type/auxiliar/equipment-by-engine-type.interface';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import { ReportEquipmentByEngineTypeService } from '@feature/components/reports/report-equipment-by-engine-type/report-equipment-by-engine-type.service';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  lastValueInTable = new Set<string>();
  tableFields: ITableFields[] = EQUIPMENT_BY_ENGINE_TYPE_TABLE_FIELDS;
  tableTotal: ITablePartial[] = EQUIPMENT_BY_ENGINE_TYPE_PARTIAL_ROW;
  tableConfig: Partial<ITableSettings> = EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG;

  data: ITableDataInterface = {
    data: [],
  };

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_BY_ENGINE_TYPE_PARTIAL_ROW_CALC(
      this.data.data as IEquipmentByEngineTypeInterface[],
    ),
    tableTotal: EQUIPMENT_BY_ENGINE_TYPE_TOTAL_ROW_CALC(
      this.data.data as IEquipmentByEngineTypeInterface[],
    ),
  };

  constructor(
    private readonly reportService: ReportEquipmentByEngineTypeService,
  ) {
    this.reportService.findAllPagination(0, -1).subscribe((data) => {
      for (const dataum of data.items) {
        this.data.data.push({
          noInventary: dataum.noInventary,
          brand: dataum.classifier.brand.name,
          model: dataum.classifier.model.name,
          machineryType: dataum.classifier.machineryType.name,
          legalPerson: dataum.legalPerson
            ? dataum.legalPerson.name
            : 'Sin datos',
        });
      }
      if (this.data.data.length === 0) {
        this.data.data.push({
          noInventary: 'Sin datos',
          brand: 'Sin datos',
          model: 'Sin datos',
          machineryType: 'Sin datos',
          legalPerson: 'Sin datos',
        });
      }

      this.partial = {
        totalPartial: EQUIPMENT_BY_ENGINE_TYPE_PARTIAL_ROW_CALC(
          this.data.data as IEquipmentByEngineTypeInterface[],
        ),
        tableTotal: EQUIPMENT_BY_ENGINE_TYPE_TOTAL_ROW_CALC(
          this.data.data as IEquipmentByEngineTypeInterface[],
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
        data[EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG.groupByField!] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG.groupByField!] as string,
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
        EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG.groupByField!
      ] == data[EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG.groupByField!]
    ) {
      return false;
    } else {
      return true;
    }
  };
}
