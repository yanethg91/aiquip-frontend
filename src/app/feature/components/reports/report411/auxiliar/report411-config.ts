import { ITableSettings } from '@shared/components/normal-grid/interfaces/table-options.interface';

export const EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG: Partial<ITableSettings> =
  {
    groupByField: 'codeEqType',
    showInitialGroup: false,
    showPartialTotal: true,
    showFooter: true,
  };
