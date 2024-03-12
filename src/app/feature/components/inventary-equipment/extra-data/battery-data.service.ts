import { Injectable } from '@angular/core';
import {
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Observable, delay, of } from 'rxjs';
import { IBatteryData } from '../interface/battery-data.interface';

@Injectable()
export class BatteryDataService implements IServeData<IBatteryData> {
  private _batteryData: IBatteryData[] = [
   
  ];

  findAllPagination(
    skip?: number | undefined,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[] | undefined,
  ): Observable<IPaginateOutDTO<IBatteryData>> {
    const skipCopy = skip && skip > 0 ? skip : 0;
    const takeCopy = (take ?? 10) + skipCopy;
    return of<IPaginateOutDTO<IBatteryData>>({
      count: this._batteryData.length,
      items: this._batteryData.slice(skipCopy, takeCopy),
    }).pipe(delay(10));
  }

  filData(dataFromDatabase: IBatteryData[]) {
    this._batteryData = dataFromDatabase;
  }

  addNewData(value: IBatteryData) {
    this._batteryData.push(value);
  }

  getAllData(): IBatteryData[] {
    return this._batteryData;
  }
}
