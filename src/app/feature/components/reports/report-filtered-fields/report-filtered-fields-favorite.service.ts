import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  ICreateFavorite,
  IFavoriteInterface,
  IUpdateFavoriteInterface,
} from '@feature/components/reports/report-filtered-fields/interfaces/favorite.interface';
import {
  CREATE_FAVORITE,
  DELETE_FAVORITE,
  FIND_ALL_FAVORITE,
  UPDATE_FAVORITE,
} from '@feature/components/reports/report-filtered-fields/report-filtered-fields-favorite.queries';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReportFilteredFieldsFavoriteService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllFavorites() {
    return this.apollo
      .query({
        query: FIND_ALL_FAVORITE,
      })
      .pipe(
        map((data) => {
          return (data.data as { findAllFavoriteDto: IFavoriteInterface[] })
            .findAllFavoriteDto;
        }),
      );
  }

  createFavorite(favoriteData: ICreateFavorite) {
    return this.apollo
      .mutate({
        mutation: CREATE_FAVORITE,
        variables: {
          createFavoriteInput: favoriteData,
        },
      })
      .pipe(
        map((data) => {
          return (data.data as { createFavorite: IFavoriteInterface })
            .createFavorite;
        }),
      );
  }

  updateFavorite(favoriteData: IUpdateFavoriteInterface) {
    return this.apollo
      .mutate({
        mutation: UPDATE_FAVORITE,
        variables: {
          updateFavoriteInput: favoriteData,
        },
      })
      .pipe(
        map((data) => {
          return (data.data as { updateFavorite: IFavoriteInterface })
            .updateFavorite;
        }),
      );
  }

  removeFavorite(id: string) {
    return this.apollo
      .mutate({
        mutation: DELETE_FAVORITE,
        variables: {
          id: id,
        },
      })
      .pipe(
        map((data) => {
          return (data.data as { removeFavorite: boolean }).removeFavorite;
        }),
      );
  }
}
