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
  equipmentsByEntityAndModelPartialCalc,
} from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.auxiliar';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.config';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import { IEquipmentByEntityAndBrandInterface } from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.interface';
import { ReportEntityAndBrandService } from '@feature/components/reports/report-entity-and-brand/report-entity-and-brand.service';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { ActivatedRoute } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit {
  lastValueInTable = new Set<string>();

  tableFields: ITableFields[] = EQUIPMENT_TABLE_FIELDS;

  tableTotal: ITablePartial[] = EQUIPMENT_PARTIAL_ROW;

  tableConfig: Partial<ITableSettings> = EQUIPMENT_TABLE_CONFIG;

  currentDate: Date;
  formattedCurrentDate: string;

  data: ITableDataInterface = {
    data: [],
  };

  private transferData: IDataTransferInterface | null = null;

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
      this.data.data as IEquipmentByEntityAndBrandInterface[],
    ),
    tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
      this.data.data as IEquipmentByEntityAndBrandInterface[],
    ),
  };

  constructor(
    private readonly reportService: ReportEntityAndBrandService,
    private activatedRoute: ActivatedRoute,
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
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      console.log('data prueba: ', JSON.parse(data['state']));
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
          console.log('Equipos: ', data.items);
          // for (const datum of data.items) {
          //   const existingIndex = this.data.data.findIndex((item: any) => {
          //     return (
          //       item?.legalPerson === datum?.legalPerson?.name ||
          //       (datum?.legalPerson?.registryCode != null &&
          //         item?.legalPerson === datum?.legalPerson.registryCode)
          //     );
          //   });
          //
          //   if (existingIndex !== -1) {
          //     this.data.data[existingIndex].count++;
          //   } else {
          //     this.data.data.push({
          //       legalPerson: datum.legalPerson.name,
          //       brand: `${datum.classifier.brand.name} / ${datum.classifier.model.name}`,
          //       count: 1,
          //       reeup: datum.legalPerson.registryCode,
          //     });
          //   }
          // }

          for (const datum of data.items) {
            const existingIndex = this.data.data.findIndex((item: any) => {
              // Verificación por legalPerson (nombre o código de registro)
              const legalPersonMatch =
                item?.legalPerson === datum?.legalPerson?.name ||
                (datum?.legalPerson?.registryCode != null &&
                  item?.legalPerson === datum?.legalPerson.registryCode);

              // Verificación por marca y modelo
              const brandMatch =
                item?.classifier === datum.classifier.model.name;

              const modelMatch =
                item?.classifier === datum.classifier.model.name;

              // Retorna true si coinciden ambos criterios
              return legalPersonMatch && brandMatch && modelMatch;
            });

            if (existingIndex !== -1) {
              this.data.data[existingIndex].count++;
            } else {
              this.data.data.push({
                legalPerson: datum.legalPerson.name,
                brand: `${datum.classifier.brand.name} / ${datum.classifier.model.name}`,
                count: 1,
                reeup: datum.legalPerson.registryCode,
              });
            }
          }

          const groupedEntities = equipmentsByEntityAndModelPartialCalc(
            data.items,
          );
          console.log(
            'Equipos agrupados por entidad y marca: ',
            groupedEntities,
          );

          this.partial = {
            totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
              this.data.data as IEquipmentByEntityAndBrandInterface[],
            ),
            tableTotal: {
              countEquipTotal: () => {
                return this.getTotal(groupedEntities);
              },
            },
            // Total Clacs Int table. Please use the same name as above and add Total at the end
            // tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
            //   this.data.data as IEquipmentByEntityAndBrandInterface[],
            // ),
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

  getTotal(originalData: any) {
    let total = 0;
    for (const item of originalData) {
      total += item.count;
    }
    console.log('Total: ', total);
    return total.toString();
  }

  /**
   * Exporta el reporte actual a Excel
   */
  exportToExcel(): void {
    if (!this.transferData) {
      alert('No hay datos para exportar');
      return;
    }

    const reportData = {
      fileName: 'aiquip/equipos-por-entidad-y-marca.jasper',
      data: {
        legalPersonIds: this.transferData.legalPersonIds,
        includeChilds: this.transferData.includeChilds,
        fechaGeneracion: this.formattedCurrentDate,
      }
    };

    const filename = `equipos-por-entidad-y-marca-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
