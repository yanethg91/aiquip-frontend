import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { DepreciationCreateDto } from '@feature/components/inv-eq/depreciation/class/depreciation-create-dto';
import {
  CREATE_DEPRECIATION,
  FIND_DEPRECIATION_BY_EQUIPMENT_ID,
  UPDATE_DEPRECIATION,
} from '@feature/components/inv-eq/depreciation/depreciation.queries';
import { map, take } from 'rxjs';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class DepreciationService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  async create(depreciation: DepreciationCreateDto) {
    console.log(
      'Datos serializados desde el create: ',
      JSON.stringify(depreciation),
    );
    try {
      await this.apollo
        .mutate({
          mutation: CREATE_DEPRECIATION,
          variables: {
            input: depreciation,
          },
        })
        .pipe(
          map((data) => {
            console.log('Datos enviados desde el backend: ', data);
            this.snackBarService.openSnackBar(
              SnackBarMessageEnum.CREATE_SUCCESSFUL,
              'success',
            );
          }),
        )
        .toPromise();
    } catch (e) {
      console.log(e);
    }
  }

  async update(depreciation: DepreciationCreateDto) {
    console.log(
      'Datos serializados desde el update: ',
      JSON.stringify(depreciation),
    );
    try {
      await this.apollo
        .mutate({
          mutation: UPDATE_DEPRECIATION,
          variables: {
            input: depreciation,
          },
        })
        .pipe(
          map((data) => {
            console.log('Datos enviados desde el backend: ', data);
            this.snackBarService.openSnackBar(
              SnackBarMessageEnum.CREATE_SUCCESSFUL,
              'success',
            );
          }),
        )
        .toPromise();
    } catch (e) {
      console.log(e);
    }
  }

  findOneByEquipmentId(equipmentId: any) {
    return this.apollo
      .query({
        query: FIND_DEPRECIATION_BY_EQUIPMENT_ID,
        variables: {
          input: equipmentId,
        },
      })
      .pipe(
        take(1),
        map((data) => {
          console.log('Data recibida del backend: ', data.data);
          return (
            data.data as {
              findOneByEquipmentId: any;
            }
          ).findOneByEquipmentId;
        }),
        catchError((err) => {
          throw err;
        }),
      );
  }
}
