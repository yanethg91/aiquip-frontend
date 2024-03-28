import { Injectable } from '@angular/core';
import { IEngineData } from '../interface/engine-data.interface';
import { ExtraDataBase } from './extra-data-base.class';

@Injectable()
export class EngineDataService extends ExtraDataBase<IEngineData> {
  constructor() {
    super();
  }


}
