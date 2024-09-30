import { ITableSettings } from '@shared/components/normal-grid/interfaces/table-options.interface';

export const EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER: Partial<ITableSettings> =
  {
    groupByField: 'noInventary',
    showInitialGroup: false,
    showPartialTotal: true,
    showFooter: true,
  };
