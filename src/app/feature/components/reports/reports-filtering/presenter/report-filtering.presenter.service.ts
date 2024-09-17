import { Injectable } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { IFormGroupIlegalPerson } from '@feature/components/reports/reports-filtering/form-groups/i-form-group-ilegal.person';
import { ILegalPersonInterface } from '@feature/components/reports/reports-filtering/interface/i-legal-person.interface';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { ReportFilteringService } from '@feature/components/reports/reports-filtering/report-filtering.service';

@Injectable({
  providedIn: 'root',
})
export class ReportFilteringPresenterService extends FormGroup<IFormGroupIlegalPerson> {
  fieldValue = '';
  legalPersonDataSource!: IDatasourceAC<IPaginateOutDTO<ILegalPersonInterface>>;
  fieldsLegalPerson = ['legalPerson.name'];
  constructor(private service: ReportFilteringService) {
    super({
      legalPerson: new FormControl<ILegalPersonInterface>(
        {} as ILegalPersonInterface,
        {
          nonNullable: true,
        },
      ),
    });
  }

  showExpr(legalPerson: ILegalPersonInterface): string {
    if (!legalPerson) {
      return '';
    }
    const name = `${legalPerson?.name}`.trim();
    if (name === '-') {
      return '';
    }
    return name || '';
  }

  loadLegalPerson() {
    this.legalPersonDataSource = {
      load: (option: IPaginateDTO) => {
        return this.service.findAllPagination(
          -0,
          -1,
          option.sortField,
          option.orSearchFields,
        );
      },
    };
  }
}
