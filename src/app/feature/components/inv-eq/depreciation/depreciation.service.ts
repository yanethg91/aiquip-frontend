import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { DepreciationCreateDto } from '@feature/components/inv-eq/depreciation/class/depreciation-create-dto';
import { CREATE_DEPRECIATION } from '@feature/components/inv-eq/depreciation/depreciation.queries';
import { map, take } from 'rxjs';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { IDepreciationInterface } from '@feature/components/inv-eq/depreciation/interface/IDepreciationInterface';

@Injectable({
  providedIn: 'root',
})
export class DepreciationService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  create(depreciation: DepreciationCreateDto) {
    return this.apollo
      .mutate({
        mutation: CREATE_DEPRECIATION,
        variables: {
          input: depreciation,
        },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.CREATE_SUCCESSFUL,
          );
          console.log(data);
          return (
            data.data as {
              createDepreciation: IDepreciationInterface;
            }
          ).createDepreciation;
        }),
      );
  }
}
