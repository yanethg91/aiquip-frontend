import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class ReportFilteringDataTransferService {
  private _dataSource: BehaviorSubject<IDataTransferInterface> =
    new BehaviorSubject<IDataTransferInterface>({
      legalPersonIds: [],
      includeChilds: false,
    });

  constructor() {}

  updateData(data: IDataTransferInterface) {
    this._dataSource.next(data);
  }

  getUpdatedData(): Observable<IDataTransferInterface> {
    return this._dataSource.asObservable();
  }
}
