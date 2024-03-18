import { Injectable } from '@angular/core';
import { IWheelData } from '../interface/wheel-data.interface';
import { ExtraDataBase } from './extra-data-base.class';

@Injectable()
export class WheelDataService extends ExtraDataBase<IWheelData> {
  remove(value: string): void {
    this.data = this.data.filter((dat) => dat.id !== value);
  }
}
