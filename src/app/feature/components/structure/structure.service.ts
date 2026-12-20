import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Structure } from './structure.queries';
import { CREATE_Structure } from './structure.queries';
import { UPDATE_Structure } from './structure.queries';
import { REMOVE_Structure } from './structure.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IStructure } from './interfaces/structure.interface';
import { IStructureCreate } from './interfaces/structure-create.interface';
import { IStructureUpdate } from './interfaces/structure-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class StructureService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IStructure>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getStructures(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IStructure | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Structure,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findAllStructures: IPaginateOutDTO<IStructure>;
            }
          ).findAllStructures.items[0];
        }),
      );
  }

  getStructures(page: IPaginateDTO): Observable<IPaginateOutDTO<IStructure>> {
    return this.apollo
      .watchQuery<{ findAllStructures: IPaginateOutDTO<IStructure> }>({
        query: GET_ALL_Structure,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.findAllStructures;
        }),
      );
  }
  createStructure(item: IStructureCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Structure,
      variables: { input: item },
    });
  }
  updateStructure(item: IStructureUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Structure,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateStructure: IStructure;
            }
          ).updateStructure;
        }),
      );
  }
  deleteStructure(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Structure,
      variables: { ids },
    });
  }
}
