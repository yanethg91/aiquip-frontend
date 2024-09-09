import { ITableSettings } from '@shared/components/normal-grid/interfaces/table-options.interface';

export const EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG: Partial<ITableSettings> =
  {
    groupByField: 'codeType',
    showInitialGroup: true,
    showPartialTotal: true,
    showFooter: true,
  };
