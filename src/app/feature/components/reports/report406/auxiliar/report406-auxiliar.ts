import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report406/auxiliar/report406-methods';
import { EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG } from '@feature/components/reports/report406/auxiliar/report406-config';
import { IReport406FieldsInterface } from '@feature/components/reports/report406/auxiliar/report406-interface';

export const EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'codeEqType',
    label: 'Código / Tipo de equipo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'initials',
    label: 'Siglas',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'brand',
    label: 'Marca',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'model',
    label: 'Modelo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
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
    field: 'country',
    label: 'Pais',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'classifierCode',
    label: 'Código',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'tuition',
    label: 'Matrícula',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'technicalState',
    label: 'Estado tecnico',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'manofactureYear',
    label: 'Año de fabricación',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'initialValue',
    label: 'Valor inicial',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'depreciation',
    label: 'Depreciación',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'sNumber',
    label: 'Serie',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'currentSituation',
    label: 'Situación actual',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'registryCode',
    label: 'Código Reeup',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'legalPerson',
    label: 'Entidad',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'entity',
    label: 'Empresa a la que pertence',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'organism',
    label: 'Organismo al que pertence',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
];

export const EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW: ITablePartial[] = [
  { field: 'countCalc', label: 'Código / Tipo de Equipo' },
  { field: 'initialsC', label: 'Siglas' },
  { field: 'brandC', label: 'Marca' },
  { field: 'modelC', label: 'Modelo' },
  { field: 'noInventaryC', label: 'No. Inventario' },
  { field: 'codeC', label: 'ContadorCodigo' },
  { field: 'countryC', label: 'Pais' },
  { field: 'tuitionC', label: 'Matricula' },
  { field: 'technicalSC', label: 'Estado Tecnico' },
  { field: 'manofacturedYC', label: 'Año de fabricacion' },
  { field: 'initialValueC', label: 'Valor inicial' },
  { field: 'depreciationC', label: 'Depreciacion' },
  { field: 'serialC', label: 'Serie' },
  { field: 'currentSituationC', label: 'Sitaacion actual' },
  { field: 'reeupC', label: 'Reeup' },
  { field: 'legalPersonC', label: 'Entindad' },
  { field: 'legalParentC', label: 'Padre' },
];

export const EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW_CALC = (
  originalData: IReport406FieldsInterface[],
) => ({
  codeC: (data: any) => {
    return getPartial<IReport406FieldsInterface>(
      data,
      'countryCode',
      EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_BY_EQUIPMENT_TYPE_TOTAL_ROW_CALC = (
  originalData: IReport406FieldsInterface[],
) => ({
  codeCTotal: (data: any) => {
    return getTotal<IReport406FieldsInterface>(
      'countryCode',
      originalData,
    ).toString();
  },
});
