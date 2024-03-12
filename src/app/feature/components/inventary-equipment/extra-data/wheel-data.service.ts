import { Injectable } from '@angular/core';
import {
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Observable, delay, of } from 'rxjs';
import { IWheelData } from '../interface/wheel-data.interface';

@Injectable()
export class WheelDataService implements IServeData<IWheelData> {
  private _wheelData: IWheelData[] = [
   
  ];

  findAllPagination(
    skip?: number | undefined,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[] | undefined,
  ): Observable<IPaginateOutDTO<IWheelData>> {
    const skipCopy = skip && skip > 0 ? skip : 0;
    const takeCopy = (take ?? 10) + skipCopy;
    return of({
      count: this._wheelData.length,
      items: this._wheelData.slice(skipCopy, takeCopy),
    }).pipe(delay(10));
  }

  filData(dataFromDatabase: IWheelData[]) {
    this._wheelData = dataFromDatabase;
  }

  addNewData(value: IWheelData) {
    this._wheelData.push(value);
  }

  getAllData(): IWheelData[] {
    return this._wheelData;
  }
}
