import { Injectable } from '@angular/core';
import { IBatteryData } from '../interface/battery-data.interface';
import { ExtraDataBase } from './extra-data-base.class';

@Injectable()
export class BatteryDataService extends ExtraDataBase<IBatteryData> {
  remove(value: string): void {
    this.data = this.data.filter((dat) => dat.id !== value);
  }
}
