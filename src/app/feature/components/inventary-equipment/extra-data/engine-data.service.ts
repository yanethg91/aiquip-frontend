import { Injectable } from '@angular/core';
import { IEngineData } from '../interface/engine-data.interface';
import { ExtraDataBase } from './extra-data-base.class';

@Injectable()
export class EngineDataService extends ExtraDataBase<IEngineData> {
  remove(value: string): void {
    this.data = this.data.filter((dat) => dat.id !== value);
  }
}
