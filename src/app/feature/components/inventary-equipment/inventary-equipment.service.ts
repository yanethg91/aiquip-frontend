import { Injectable } from '@angular/core';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IServeData,
  ISorting,
  ISearchFilter,
  IPaginateOutDTO,
  IPaginateDTO,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { IFindOneResourceService } from '@shared/interfaces/find-one-resource-service.interface';
import { Apollo } from 'apollo-angular';
import { Observable, take, map } from 'rxjs';
import { InventaryEquipmentCreateDto } from './class/inventary-equipment-create.dto';
import { InventaryEquipmentUpdateDto } from './class/inventary-equipment-update.dto';
import {
  FIND_ALL_PAGINATION_EQUIPMENT,
  FIND_ONE_BY_ID_EQUIPMENT,
  CREATE_EQUIPMENT,
  UPDATE_EQUIPMENT,
  REMOVE_EQUIPMENT,
} from './inventary-equipment.queries';
import { IInventaryEquipment } from './interface/inventary-equipment.interface';

@Injectable()
export class InventaryEquipmentService
  implements IServeData<IInventaryEquipment>, IFindOneResourceService
{
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    takeData?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IInventaryEquipment>> {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      select: [
        { key: 'equipment.province', alias: 'province' },
        { key: 'equipment.currentSituation', alias: 'currentSituation' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'equipment.legalPerson', alias: 'legalPerson' },
        { key: 'equipment.powerUom', alias: 'powerUom' },
        { key: 'equipment.uomWG', alias: 'uomWG' },
        { key: 'equipment.uomW', alias: 'uomW' },
        { key: 'equipment.uomPF', alias: 'uomPF' },
      ],
      searchFields,
      orSearchFields,
    };
    return this.apollo
      .watchQuery({
        query: FIND_ALL_PAGINATION_EQUIPMENT,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getEquipment: IPaginateOutDTO<IInventaryEquipment>;
            }
          ).getEquipment;
        }),
      );
  }

  findOneById(id: string) {
    return this.apollo
      .watchQuery({
        query: FIND_ONE_BY_ID_EQUIPMENT,
        variables: {
          id,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findOne: IInventaryEquipment;
            }
          ).findOne;
        }),
      );
  }

  findOneResource(page: IPaginateDTO): Observable<any> {
    return this.apollo
      .watchQuery({
        query: FIND_ALL_PAGINATION_EQUIPMENT,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getEquipment: IPaginateOutDTO<IInventaryEquipment>;
            }
          ).getEquipment.items[0];
        }),
      );
  }

  create(equipment: InventaryEquipmentCreateDto) {
    return this.apollo
      .mutate({
        mutation: CREATE_EQUIPMENT,
        variables: {
          input: equipment,
        },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.CREATE_SUCCESSFUL,
          );
          return (
            data.data as {
              createInventaryEquipment: IInventaryEquipment;
            }
          ).createInventaryEquipment;
        }),
      );
  }

  edit(equipment: InventaryEquipmentUpdateDto) {
    return this.apollo
      .mutate({
        mutation: UPDATE_EQUIPMENT,
        variables: {
          input: equipment,
        },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_SUCCESSFUL,
          );
          return (
            data.data as {
              createInventaryEquipment: IInventaryEquipment;
            }
          ).createInventaryEquipment;
        }),
      );
  }

  remove(ids: string[]) {
    return this.apollo
      .mutate({
        mutation: REMOVE_EQUIPMENT,
        variables: {
          ids,
        },
      })
      .pipe(
        take(1),
        map(() => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.DELETE_SUCCESSFUL,
          );
        }),
      );
  }
}
