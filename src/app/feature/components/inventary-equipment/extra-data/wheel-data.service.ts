import { Injectable } from '@angular/core';
import { IServeData } from '@shared/components/data-grid/component/interface';
import { IWheelData } from '../interface/wheel-data.interface';
import { ExtraDataBase } from './extra-data-base.class';

@Injectable()
export class WheelDataService
  extends ExtraDataBase<IWheelData>
  implements IServeData<IWheelData>
{
  remove(value: string): void {
    this.data = this.data.filter((dat) => dat.id !== value);
  }
}
