import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';

@Injectable({
  providedIn: 'root',
})
export class ReportFilteredFieldsService {
  constructor(
    private apollo: Apollo,
    private readonly snackbarService: SnackBarService,
  ) {}

  findAllPagination() {}
}
