import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IEquipmentsWithRepeatedInventoryNumberInterface } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/auxiliar/report-equipments-with-repeated-inventory-number-interface';
import { EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/auxiliar/report-equipments-with-repeated-inventory-number-config';
import {
  getMany,
  getManyTotal,
  getPartial,
  getTotal,
} from '@feature/components/reports/report-equipments-with-repeated-inventory-number/auxiliar/report-equipments-with-repeated-inventory-number-methods';

export const EQUIPMENT_TABLE_FIELDS_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER: ITableFields[] =
  [
    {
      field: 'noInventary',
      label: 'No. Inventario',
      sort: false,
      filter: false,
      type: 'string',
      width: 10,
      position: 'center',
    },
    {
      field: 'legalPerson',
      label: 'Entidades que la poseen',
      sort: false,
      filter: false,
      type: 'string',
      width: 10,
      position: 'center',
    },
    {
      field: 'count',
      label: 'Cantidad',
      sort: false,
      filter: false,
      type: 'string',
      width: 10,
      position: 'center',
    },
  ];

export const EQUIPMENT_PARTIAL_ROW_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER: ITablePartial[] =
  [
    { field: 'countCalc', label: 'Contador' },
    { field: 'countEquip', label: 'TotalEquipos' },
  ];

export const EQUIPMENT_PARTIAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER =
  (originalData: IEquipmentsWithRepeatedInventoryNumberInterface[]) => ({
    countCalc: (data: any) => {
      return getPartial<IEquipmentsWithRepeatedInventoryNumberInterface>(
        data,
        'noInventary',
        EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER.groupByField!,
        originalData,
      ).toString();
    },
    countEquip: (data: any) => {
      return getMany<IEquipmentsWithRepeatedInventoryNumberInterface>(
        data,
        'count',
        EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER.groupByField!,
        originalData,
      ).toString();
    },
  });

export const EQUIPMENT_TOTAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER =
  (originalData: IEquipmentsWithRepeatedInventoryNumberInterface[]) => ({
    countCalcTotal: (data: any) => {
      return getTotal<IEquipmentsWithRepeatedInventoryNumberInterface>(
        EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER.groupByField!,
        originalData,
      ).toString();
    },

    countEquipTotal: (data: any) => {
      return getManyTotal<IEquipmentsWithRepeatedInventoryNumberInterface>(
        EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER.groupByField!,
        originalData,
      ).toString();
    },
  });
