import { DepreciationType } from '@feature/components/inv-eq/depreciation/class/depreciation.type';

export class DepreciationCreateDto {
  public id: string | null;
  public initialValue: number | null;
  public bookValue: number | null;
  public rateDepreciation: number | null;
  public accumulatedDepreciation: number | null;
  public residualValue: number | null;
  public equipment: string | null;
  public equipmentId: string | null;

  constructor(element?: Partial<DepreciationType>) {
    this.id = element?.id ?? null;
    this.initialValue = element?.initialValue ?? null;
    this.bookValue = element?.bookValue ?? null;
    this.rateDepreciation = element?.rateDepreciation ?? null;
    this.accumulatedDepreciation = element?.accumulatedDepreciation ?? null;
    this.residualValue = element?.residualValue ?? null;
    this.equipment = element?.equipment ?? '';
    this.equipmentId = element?.equipmentId ?? '';
  }
}
