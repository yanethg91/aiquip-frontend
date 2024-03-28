import { Injectable } from '@angular/core';
import { IWheelData } from '../interface/wheel-data.interface';
import { ExtraDataBase } from './extra-data-base.class';

@Injectable()
export class WheelDataService extends ExtraDataBase<IWheelData> {
  constructor() {
    super();
  }


}
