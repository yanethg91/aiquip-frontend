import { Component, OnInit } from '@angular/core';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_PARTIAL_ROW,
  EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_PARTIAL_ROW_CALC,
  EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_ROW_CALC,
  EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_FIELDS,
  equipmentsWithEngineWithoutSerialNumber,
} from '@feature/components/reports/report-equipment-with-engine-without-serial-number/auxiliar/report-equipment-with-engine-without-serial-number.auxiliar';
import { EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/auxiliar/report-equipment-with-engine-without-serial-number.config';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import { ReportEquipmentWithEngineWithoutSerialNumberService } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number.service';
import { IEquipementsWithEngineWithoutSerialNumber } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/auxiliar/report-equipment-with-engine-without-serial-number.interface';
import { ActivatedRoute } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent implements OnInit {
  lastValueInTable = new Set<string>();
  tableFields: ITableFields[] = EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_FIELDS;
  tableTotal: ITablePartial[] = EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_PARTIAL_ROW;
  tableConfig: Partial<ITableSettings> =
    EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG;

  currentDate: Date;
  formattedCurrentDate: string;

  data: ITableDataInterface = {
    data: [],
  };

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_PARTIAL_ROW_CALC(
      this.data.data as IEquipementsWithEngineWithoutSerialNumber[],
    ),
    tableTotal: {
      codeType: () => {
        const empty: never[] = [];
        return this.getTotal(empty);
      },
    },
  };

  constructor(
    private readonly reportService: ReportEquipmentWithEngineWithoutSerialNumberService,
    private activatedRoute: ActivatedRoute,
  ) {
    this.currentDate = new Date();
    this.formattedCurrentDate = this.currentDate.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });

    // this.reportService.findAll().subscribe({
    //   next: (data) => {
    //     console.log(data);
    //     for (let i = 0; i < data.length; i++) {
    //       const datum = data[i];
    //       this.data.data.push({
    //         code: datum.classifier.equipmentType.code,
    //         codeType: `${datum.classifier.equipmentType.code} / ${datum.classifier.equipmentType.name}`,
    //         noInventary: datum.noInventary,
    //         country: datum.province.country.name,
    //         brand: datum.classifier.brand.name,
    //         model: datum.classifier.model.name,
    //         technicalState: datum.technicalState.name,
    //         currentSituation: datum.currentSituation.name,
    //         legalPerson: datum.legalPerson
    //           ? datum.legalPerson.name
    //           : 'Sin datos',
    //       });
    //     }
    //     if (data.length === 0) {
    //       this.data.data.push({
    //         code: 'Sin datos',
    //         codeType: 'Sin datos',
    //         noInventary: 'Sin datos',
    //         country: 'Sin datos',
    //         brand: 'Sin datos',
    //         model: 'Sin datos',
    //         technicalState: 'Sin datos',
    //         currentSituation: 'Sin datos',
    //         legalPerson: 'Sin datos',
    //       });
    //     }
    //
    //     const entitiesGrouped = equipmentsWithEngineWithoutSerialNumber(data);
    //     console.log(entitiesGrouped);
    //
    //     this.partial = {
    //       totalPartial: EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_ROW_CALC(
    //         this.data.data as IEquipementsWithEngineWithoutSerialNumber[],
    //       ),
    //       tableTotal: {
    //         codeTypeCalcTotal: () => {
    //           return this.getTotal(entitiesGrouped);
    //         },
    //       },
    //     };
    //   },
    //   error: (err) => {
    //     console.log('Fallo al recuperar los equipos. ', err);
    //   },
    // });
  }

  ngOnInit(): void {
    console.log('pasar el findAll para aca');
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTransfered: IDataTransferInterface = JSON.parse(data['state']);
      return this.reportService
        .findAllPagination(dataTransfered.legalPersonIds)
        .subscribe((data) => {
          for (let i = 0; i < data.length; i++) {
            const datum = data[i];
            this.data.data.push({
              code: datum.classifier.equipmentType.code,
              codeType: `${datum.classifier.equipmentType.code} / ${datum.classifier.equipmentType.name}`,
              noInventary: datum.noInventary,
              country: datum.province.country.name,
              brand: datum.classifier.brand.name,
              model: datum.classifier.model.name,
              technicalState: datum.technicalState.name,
              currentSituation: datum.currentSituation.name,
              legalPerson: datum.legalPerson
                ? datum.legalPerson.name
                : 'Sin datos',
            });
          }
          if (data.length === 0) {
            this.data.data.push({
              code: 'Sin datos',
              codeType: 'Sin datos',
              noInventary: 'Sin datos',
              country: 'Sin datos',
              brand: 'Sin datos',
              model: 'Sin datos',
              technicalState: 'Sin datos',
              currentSituation: 'Sin datos',
              legalPerson: 'Sin datos',
            });
          }

          const entitiesGrouped = equipmentsWithEngineWithoutSerialNumber(data);
          console.log(entitiesGrouped);

          this.partial = {
            totalPartial: EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_ROW_CALC(
              this.data.data as IEquipementsWithEngineWithoutSerialNumber[],
            ),
            tableTotal: {
              codeTypeCalcTotal: () => {
                return this.getTotal(entitiesGrouped);
              },
            },
          };
        });
    });
  }

  ngOnInit(): void {
    console.log('pasar el findAll para aca');
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTransfered: IDataTransferInterface = JSON.parse(data['state']);
      return this.reportService
        .findAllPagination(dataTransfered.legalPersonIds)
        .subscribe((data) => {
          for (let i = 0; i < data.length; i++) {
            const datum = data[i];
            this.data.data.push({
              code: datum.classifier.equipmentType.code,
              codeType: `${datum.classifier.equipmentType.code} / ${datum.classifier.equipmentType.name}`,
              noInventary: datum.noInventary,
              country: datum.province.country.name,
              brand: datum.classifier.brand.name,
              model: datum.classifier.model.name,
              technicalState: datum.technicalState.name,
              currentSituation: datum.currentSituation.name,
              legalPerson: datum.legalPerson
                ? datum.legalPerson.name
                : 'Sin datos',
            });
          }
          if (data.length === 0) {
            this.data.data.push({
              code: 'Sin datos',
              codeType: 'Sin datos',
              noInventary: 'Sin datos',
              country: 'Sin datos',
              brand: 'Sin datos',
              model: 'Sin datos',
              technicalState: 'Sin datos',
              currentSituation: 'Sin datos',
              legalPerson: 'Sin datos',
            });
          }

          const entitiesGrouped = equipmentsWithEngineWithoutSerialNumber(data);
          console.log(entitiesGrouped);

          this.partial = {
            totalPartial: EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_ROW_CALC(
              this.data.data as IEquipementsWithEngineWithoutSerialNumber[],
            ),
            tableTotal: {
              codeTypeCalcTotal: () => {
                return this.getTotal(entitiesGrouped);
              },
            },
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
        data[
          EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG.groupByField!
        ] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[
          EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG.groupByField!
        ] as string,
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
        EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG.groupByField!
      ] == data[EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG.groupByField!]
    ) {
      return false;
    } else {
      return true;
    }
  };

  getTotal(originalData: any) {
    let total = 0;
    for (const item of originalData) {
      total += item.count;
    }
    return total.toString();
  }
}
