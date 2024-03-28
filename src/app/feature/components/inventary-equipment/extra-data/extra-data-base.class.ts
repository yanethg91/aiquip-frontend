import {
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Observable, delay, of } from 'rxjs';

export class ExtraDataBase<T> implements IServeData<T> {
  protected data: T[] = new Array<T>();

  findAllPagination(
    skip?: number | undefined,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[] | undefined,
  ): Observable<IPaginateOutDTO<T>> {
    const skipCopy = skip && skip > 0 ? skip : 0;
    const takeCopy = (take ?? 10) + skipCopy;
    return of({
      count: this.data.length,
      items: this.data.slice(skipCopy, takeCopy),
    }).pipe(delay(10));
  }

  filData(dataFromDatabase: T[]) {
    this.data = dataFromDatabase;
  }

  addNewData(value: T) {
    this.data.push(value);
  }

  getAllData(): T[] {
    return this.data;
  }

  remove(value: string): void {
    this.data = this.data.filter((dat) => (dat as { id: string }).id !== value);
  }
}
