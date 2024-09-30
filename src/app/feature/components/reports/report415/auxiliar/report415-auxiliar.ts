import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { EQUIPMENT_TABLE_CONFIG_REPORT415 } from '@feature/components/reports/report415/auxiliar/report415-config';
import {
  getAverage,
  getTotal,
  getTotalSum,
} from '@feature/components/reports/report415/auxiliar/report415-methods';
import { IReport415FieldsInterface } from '@feature/components/reports/report415/auxiliar/report415-interface';

export const EQUIPMENT_TABLE_FIELDS_REPORT415: ITableFields[] = [
  {
    field: 'code',
    label: 'Código',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'equipmentType',
    label: 'Tipo de equipo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'equipmentCount',
    label: 'Cant Eq',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'countryCount',
    label: 'Cant Países',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'brandCount',
    label: 'Cant Marca',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'modelCount',
    label: 'Cant Mod',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'avgUseLife',
    label: 'Prom VU',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'avgAge',
    label: 'Prom Edad',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'avgFundamental',
    label: 'Prom P Fund',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'avgPot',
    label: 'Prom Pot',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'red04',
    label: 'REd0-4',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'red59',
    label: 'REd5-9',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'red1014',
    label: 'REd10-14',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'red14',
    label: 'REd+14',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'avgInitialValue',
    label: 'PromVInic',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'avgPrice',
    label: 'PromPrec',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'avgDep',
    label: 'PromDep',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'technicalStateB',
    label: 'Est TécB',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'technicalStateR',
    label: 'Est TécR',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'technicalStateM',
    label: 'Est TécM',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
];

export const EQUIPMENT_PARTIAL_ROW_REPORT415: ITablePartial[] = [
  { field: 'countCalc', label: 'Codigo de equipo' },
  { field: 'equipmentCalc', label: 'equipmentCalc' },
  { field: 'countryCalc', label: 'countryCalc' },
  { field: 'brandCalc', label: 'brandCalc' },
  { field: 'modelCalc', label: 'modelCalc' },
  { field: 'avgVUCalc', label: 'avgVUCalc' },
  { field: 'avgAgeCalc', label: 'avgAgeCalc' },
  { field: 'avgFundCalc', label: 'avgFundCalc' },
  { field: 'avgPotCalc', label: 'avgPotCalc' },
  { field: 'red04Calc', label: 'red04Calc' },
  { field: 'red59Calc', label: 'red59Calc' },
  { field: 'red1014Calc', label: 'red1014Calc' },
  { field: 'red14Calc', label: 'red14Calc' },
  { field: 'avgIVCalc', label: 'avgIVCalc' },
  { field: 'avgPriceCalc', label: 'avgPriceCalc' },
  { field: 'avgDepCalc', label: 'avgDepCalc' },
  { field: 'tsBCalc', label: 'tsBCalc' },
  { field: 'tsRCalc', label: 'tsRCalc' },
  { field: 'tsMCalc', label: 'tsMCalc' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC_REPORT415 = (
  originalData: IReport415FieldsInterface[],
) => ({});

export const EQUIPMENT_TOTAL_ROW_CALC_REPORT415 = (
  originalData: IReport415FieldsInterface[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IReport415FieldsInterface>(
      EQUIPMENT_TABLE_CONFIG_REPORT415.groupByField!,
      originalData,
    ).toString();
  },

  equipmentCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'equipmentCount',
      originalData,
    ).toString();
  },

  countryCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'countryCount',
      originalData,
    ).toString();
  },

  brandCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'brandCount',
      originalData,
    ).toString();
  },

  modelCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'modelCount',
      originalData,
    ).toString();
  },

  avgVUCalcTotal: (data: any) => {
    return getAverage<IReport415FieldsInterface>('avgUseLife', originalData)
      .toFixed(2)
      .toString();
  },

  avgAgeCalcTotal: (data: any) => {
    return getAverage<IReport415FieldsInterface>('avgAge', originalData)
      .toFixed(2)
      .toString();
  },

  avgFundCalcTotal: (data: any) => {
    return getAverage<IReport415FieldsInterface>(
      'avgFundamental',
      originalData,
    )
      .toFixed(2)
      .toString();
  },

  avgPotCalcTotal: (data: any) => {
    return getAverage<IReport415FieldsInterface>('avgPot', originalData)
      .toFixed(2)
      .toString();
  },

  red04CalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'red04',
      originalData,
    ).toString();
  },

  red59CalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'red59',
      originalData,
    ).toString();
  },

  red1014CalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'red1014',
      originalData,
    ).toString();
  },

  red14CalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'red14',
      originalData,
    ).toString();
  },

  avgIVCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'avgInitialValue',
      originalData,
    )
      .toFixed(2)
      .toString();
  },

  avgPriceCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>('avgPrice', originalData)
      .toFixed(2)
      .toString();
  },

  avgDepCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>('avgDep', originalData)
      .toFixed(2)
      .toString();
  },

  tsBCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'technicalStateB',
      originalData,
    ).toString();
  },

  tsRCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'technicalStateR',
      originalData,
    ).toString();
  },

  tsMCalcTotal: (data: any) => {
    return getTotalSum<IReport415FieldsInterface>(
      'technicalStateM',
      originalData,
    ).toString();
  },
});
