import { IFuelType } from './fuel-type.interface';

export interface IFuel {
  readonly id: string;
  readonly name: string;
  readonly fuelType: IFuelType;
  readonly description?: string;
  readonly octaneRating?: string;
}
