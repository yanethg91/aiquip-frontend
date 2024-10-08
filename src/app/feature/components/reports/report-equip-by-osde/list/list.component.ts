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
} from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.auxiliar';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.config';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import { IReportEquipByOsde } from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.interface';
import { ReportEquipByOsdeService } from '@feature/components/reports/report-equip-by-osde/report-equip-by-osde.service';
import { ActivatedRoute } from '@angular/router';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';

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

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
      this.data.data as IReportEquipByOsde[],
    ),
    tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
      this.data.data as IReportEquipByOsde[],
    ),
  };

  constructor(
    private readonly reportService: ReportEquipByOsdeService,
    private readonly activatedRoute: ActivatedRoute,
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
    //       (item: any) => item.legalPerson === mydata.legalPerson.name,
    //     );
    //
    //     if (existingIndex !== -1) {
    //       this.data.data[existingIndex].count++;
    //     } else {
    //       this.data.data.push({
    //         legalPerson: mydata.legalPerson.name,
    //         noInventary: mydata.noInventary,
    //         count: 1,
    //       });
    //     }
    //   }
    //   this.partial = {
    //     totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
    //       this.data.data as IReportEquipByOsde[],
    //     ),
    //     // Total Clacs Int table. Please use the same name as above and add Total at the end
    //     tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
    //       this.data.data as IReportEquipByOsde[],
    //     ),
    //   };
    // });
  }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTranfered: IDataTransferInterface = JSON.parse(data['state']);
      const page: IPaginateDTO = {
        skip: 0,
        take: -1,
      };

      let result: any;

      if (
        !dataTranfered.organismIds &&
        !dataTranfered.legalPersonIds &&
        !dataTranfered.includeChilds
      ) {
        // Obtener todos los equipos de todas las osdes y entidades del pais
      }
      return this.reportService.findAllPagination(0, -1).subscribe((data) => {
        for (const mydata of data.items) {
          const existingIndex = this.data.data.findIndex(
            (item: any) => item.legalPerson === mydata.legalPerson.name,
          );

          if (existingIndex !== -1) {
            this.data.data[existingIndex].count++;
          } else {
            this.data.data.push({
              legalPerson: mydata.legalPerson.name,
              noInventary: mydata.noInventary,
              count: 1,
            });
          }
        }
        this.partial = {
          totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
            this.data.data as IReportEquipByOsde[],
          ),
          // Total Clacs Int table. Please use the same name as above and add Total at the end
          tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
            this.data.data as IReportEquipByOsde[],
          ),
        };
      });
      // else {
      //   if (
      //     dataTranfered.legalPersonIds &&
      //     dataTranfered.legalPersonIds.length > 0
      //   ) {
      //     if (dataTranfered.includeChilds) {
      //       result = this.reportService.findAllEquipments(
      //         page,
      //         dataTranfered.organismIds,
      //         dataTranfered.legalPersonIds,
      //         dataTranfered.includeChilds,
      //       );
      //     } else {
      //       result =
      //         this.reportService.findAllEquipmentsBySelectedOsdesAndEntities(
      //           page,
      //           dataTranfered.organismIds,
      //           dataTranfered.legalPersonIds,
      //         );
      //     }
      //   } else {
      //     result = this.reportService.findAllEquipmentsOnlyBySelectedOsdes(
      //       page,
      //       dataTranfered.organismIds,
      //     );
      //   }
      // }
    });
  }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTranfered: IDataTransferInterface = JSON.parse(data['state']);
      const page: IPaginateDTO = {
        skip: 0,
        take: -1,
      };

      let result: any;

      if (
        dataTranfered.legalPersonIds &&
        dataTranfered.legalPersonIds.length > 0
      ) {
        if (dataTranfered.includeChilds) {
          result = this.reportService.findAllEquipments(
            page,
            dataTranfered.organismIds,
            dataTranfered.legalPersonIds,
            dataTranfered.includeChilds,
          );
        } else {
          result =
            this.reportService.findAllEquipmentsBySelectedOsdesAndEntities(
              page,
              dataTranfered.organismIds,
              dataTranfered.legalPersonIds,
            );
        }
      } else {
        result = this.reportService.findAllEquipmentsOnlyBySelectedOsdes(
          page,
          dataTranfered.organismIds,
        );
      }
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
