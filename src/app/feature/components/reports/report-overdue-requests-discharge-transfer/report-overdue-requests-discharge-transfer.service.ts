import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { GET_ALL_TRANSFER_DISCHARGE_REQUESTS_BY_LEGAL_PERSON_IDS } from '@feature/components/reports/report-overdue-requests-discharge-transfer/report-overdue-requests-discharge-transfer.queries';
import { map } from 'rxjs';
import { IReportOverdueRequests } from '@feature/components/reports/report-overdue-requests-discharge-transfer/auxiliar/report-overdue-requests.interface';

@Injectable({
  providedIn: 'root',
})
export class ReportOverdueRequestsDischargeTransferService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    page: IPaginateDTO,
    legalPersonIds?: string[] | null,
    includeChilds?: boolean | null,
  ) {
    return this.apollo
      .watchQuery<{
        findAllTransferDischargeRequests: IPaginateOutDTO<IReportOverdueRequests>;
      }>({
        query: GET_ALL_TRANSFER_DISCHARGE_REQUESTS_BY_LEGAL_PERSON_IDS,
        variables: {
          page,
          legalPersonIds: legalPersonIds || [],
          includeChildren: includeChilds || false,
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.findAllTransferDischargeRequests;
        }),
      );
  }
}
