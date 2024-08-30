import { ITableSettings } from '@shared/components/normal-grid/interfaces/table-options.interface';

export const DEPRECIATION_TABLE_CONFIG: Partial<ITableSettings> = {
  groupByField: 'code',
  showInitialGroup: true,
  showPartialTotal: true,
  showFooter: true,
};
