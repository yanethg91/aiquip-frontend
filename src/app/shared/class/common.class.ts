import { LocalProjectStorageService } from '@shared/services/local-project-storage.service';
import { inject } from '@angular/core';
import { disableAction } from '@shared/util/disable-action';

export class CommonClass {
  protected cookieStorage: LocalProjectStorageService = inject(
    LocalProjectStorageService,
  );

  protected disableCreateAction = false;
  protected disableUpdateAction = false;
  protected disableDeleteAction = false;

  disableActions(element: {
    create: string[];
    update: string[];
    delete: string[];
    read?: string[];
  }) {
    this.disableCreateAction = disableAction(
      this.cookieStorage,
      element.create,
    );

    this.disableUpdateAction = disableAction(
      this.cookieStorage,
      element.update,
    );

    this.disableDeleteAction = disableAction(
      this.cookieStorage,
      element.delete,
    );
  }
}
