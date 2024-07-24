import { DepreciationType } from '@feature/components/inv-eq/depreciation/class/depreciation.type';

export class DepreciationCreateDto {
  public initialValue: number | null;
  public bookValue: number | null;
  public rateToDepreciate: number | null;
  public accumulatedDepreciation: number | null;
  public residualValue: number | null;
  public equipment: string | null;

  constructor(element?: Partial<DepreciationType>) {
    this.initialValue = element?.initialValue ?? null;
    this.bookValue = element?.bookValue ?? null;
    this.rateToDepreciate = element?.rateToDepreciate ?? null;
    this.accumulatedDepreciation = element?.accumulatedDepreciation ?? null;
    this.residualValue = element?.residualValue ?? null;
    this.equipment = element?.equipment ?? '';
  }
}
