import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IReportEquipByOsde } from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.interface';
import {
  getMany,
  getManyTotal,
  getPartial,
  getTotal,
} from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.config';

export const EQUIPMENT_TABLE_FIELDS: ITableFields[] = [
  // {
  //   field: 'organism',
  //   label: 'Organismos',
  //   sort: false,
  //   filter: false,
  //   type: 'string',
  //   width: 100,
  //   position: 'center',
  // },
  {
    field: 'legalPerson',
    label: 'Entidades',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Cantidad de Equipos',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
    position: 'right',
  },
];

export const EQUIPMENT_PARTIAL_ROW: ITablePartial[] = [
  //{ field: 'countOrganism', label: 'TotalOrganismos' },
  { field: 'countEquip', label: 'TotalEquipos' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC = (
  originalData: IReportEquipByOsde[],
) => ({
  countEquip: (data: any) => {
    return getMany<IReportEquipByOsde>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (
  originalData: IReportEquipByOsde[],
) => ({
  countEquipTotal: (data: any) => {
    return getManyTotal<IReportEquipByOsde>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
