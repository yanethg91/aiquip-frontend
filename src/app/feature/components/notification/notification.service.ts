import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_Notification } from './notification.queries';
import { CREATE_CreateNotification } from './notification.queries';
import { UPDATE_UpdateNotification } from './notification.queries';
import { REMOVE_DeleteNotification } from './notification.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { INotification } from './interfaces/notification.interface';
import { INotificationCreate } from './interfaces/notification-create.interface';
import { INotificationUpdate } from './interfaces/notification-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class NotificationService {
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
  ): Observable<IPaginateOutDTO<INotification>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getNotifications(page);
  }

  findOneResource(page: IPaginateDTO): Observable<INotification | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Notification,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              notifications: IPaginateOutDTO<INotification>;
            }
          ).notifications.items[0];
        }),
      );
  }

  getNotifications(page: IPaginateDTO): Observable<IPaginateOutDTO<INotification>> {
    return this.apollo
      .watchQuery<{ notifications: IPaginateOutDTO<INotification> }>({
        query: GET_ALL_Notification,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.notifications;
        }),
      );
  }

  createNotification(item: INotificationCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateNotification,
      variables: { input: item },
    });
  }

  updateNotification(item: INotificationUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateNotification,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateNotification: INotification;
            }
          ).updateNotification;
        }),
      );
  }

  deleteNotification(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteNotification,
      variables: { ids },
    });
  }
}
