import { Injectable } from '@angular/core';
import {
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Observable, delay, of } from 'rxjs';
import { IEngineData } from '../interface/engine-data.interface';

@Injectable()
export class EngineDataService implements IServeData<IEngineData> {
  private _engineData: IEngineData[] = [
   
  ];

  findAllPagination(
    skip?: number | undefined,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[] | undefined,
  ): Observable<IPaginateOutDTO<IEngineData>> {
    const skipCopy = skip && skip > 0 ? skip : 0;
    const takeCopy = (take ?? 10) + skipCopy;
    return of<IPaginateOutDTO<IEngineData>>({
      count: this._engineData.length,
      items: this._engineData.slice(skipCopy, takeCopy),
    }).pipe(delay(10));
  }

  filData(dataFromDatabase: IEngineData[]) {
    this._engineData = dataFromDatabase;
  }

  addNewData(value: IEngineData) {
    this._engineData.push(value);
    console.log(this._engineData);
  }

  getAllData(): IEngineData[] {
    return this._engineData;
  }
}
