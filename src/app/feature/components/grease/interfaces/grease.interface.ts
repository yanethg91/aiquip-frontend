import { IGreaseType } from './grease-type.interface';

export interface IGrease {
  readonly id: string;
  readonly name: string;
  readonly greaseType: IGreaseType;
  readonly description?: string;
  readonly manufacturer?: string;
  readonly partNumber?: string;
}
