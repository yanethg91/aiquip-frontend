import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';
import { IFindOneResourceService } from '@shared/interfaces/find-one-resource-service.interface';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { BehaviorSubject, map, Observable, take } from 'rxjs';
import {
  GET_ALL_LEGAL_PERSON_EXCEPT_NATION,
  GET_ALL_LEGAL_PERSONS,
} from '@feature/components/workflow-status-transition/legal-person.queries';
import { ICreateLegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/create-legal-person.interface';
import { AllowedOperation } from '@shared/components/data-grid/component/enum/paginate-operator.enum';

@Injectable()
export class SelectedLegalPersonService
  implements IServeData<ILegalPersonInterface>, IFindOneResourceService
{
  dataToPass: ICreateLegalPersonInterface[] = [];
  dataToAdd: string[] = [];

  updateSubjectBehavior: BehaviorSubject<boolean> =
    new BehaviorSubject<boolean>(false);

  changeValueSubjectBehavior: BehaviorSubject<boolean> =
    new BehaviorSubject<boolean>(false);

  name: ISearchFilter = {
    field: 'legalPerson.name',
    operation: AllowedOperation.EQUALS,
    values: 'true',
  };

  fields: ISearchFilter[] = [this.name] ?? null;

  public selectedLegalPersonsSubject = new BehaviorSubject<
    ILegalPersonInterface[]
  >([]);

  selectedLegalPersons$ = this.selectedLegalPersonsSubject.asObservable();

  // Datos para actualizar el formControl selectedLegalPersons en el formulario principal
  private _selectedLegalPersons: BehaviorSubject<ILegalPersonInterface[]> =
    new BehaviorSubject<ILegalPersonInterface[]>([]);

  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  get selectedLegalPersons(): Observable<ILegalPersonInterface[]> {
    return this._selectedLegalPersons.asObservable();
  }

  addElements(dataToAdd: string[]) {
    for (const element of dataToAdd) {
      this.dataToAdd.push(element);
      this.dataToPass?.push({
        quantity: 1,
        resource: element,
        use: 1,
      });
    }
    console.log('Elementos almacenados: ', this.dataToAdd);
    this.updateSubjectBehavior.next(true);
    this.changeValueSubjectBehavior.next(true);

    this.findAllPagination(0, 1000, undefined, [
      {
        field: 'legalPerson.id',
        operation: 'IN' as AllowedOperation,
        values: this.dataToAdd,
      },
    ]).subscribe((response) => {
      this._selectedLegalPersons.next(response.items);
    });
  }

  deleteData(dataToDelete: string) {
    this.dataToAdd = this.dataToAdd.filter(
      (data: string) => data != dataToDelete,
    );
    this.dataToPass = this.dataToPass.filter(
      (data: ICreateLegalPersonInterface) => data.resource != dataToDelete,
    );
    this.updateSubjectBehavior.next(true);

    this._selectedLegalPersons.next(
      this._selectedLegalPersons.value.filter((p) => p.id !== dataToDelete),
    );
  }

  dataArray(): string[] {
    return this.dataToAdd;
  }

  cleanData(): void {
    this.dataToAdd = [];
    this.dataToPass = [];
  }

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<ILegalPersonInterface>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    if (this.dataToAdd.length > 0) {
      page.searchFields?.push({
        field: 'legalPerson.id',
        operation: 'IN' as AllowedOperation,
        values: this.dataToAdd,
      });
    } else {
      page.searchFields?.push({
        field: 'legalPerson.registryCode',
        operation: 'EQUALS' as AllowedOperation,
        values: [''],
      });
    }

    return this.findLegalPersons(page);
  }

  findLegalPersons(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<ILegalPersonInterface>> {
    return this.apollo
      .watchQuery<{
        findAllExceptNation: IPaginateOutDTO<ILegalPersonInterface>;
      }>({
        query: GET_ALL_LEGAL_PERSON_EXCEPT_NATION,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.findAllExceptNation;
        }),
      );
  }

  findOneResource(
    page: IPaginateDTO,
  ): Observable<ILegalPersonInterface | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_LEGAL_PERSON_EXCEPT_NATION,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findAllExceptNation: IPaginateOutDTO<ILegalPersonInterface>;
            }
          ).findAllExceptNation.items[0];
        }),
      );
  }

  // Método para establecer los valores
  setSelectedLegalPersons(persons: ILegalPersonInterface[]): void {
    this.selectedLegalPersonsSubject.next(persons);
  }

  // Método para añadir una persona
  addLegalPerson(person: ILegalPersonInterface): void {
    const current = this.selectedLegalPersonsSubject.value;
    this.selectedLegalPersonsSubject.next([...current, person]);
  }

  // Método para eliminar una persona
  removeLegalPerson(personId: string): void {
    const current = this.selectedLegalPersonsSubject.value;
    this.selectedLegalPersonsSubject.next(
      current.filter((p) => p.id !== personId),
    );
  }

  // Método para limpiar la selección
  clearSelection(): void {
    this.selectedLegalPersonsSubject.next([]);
  }
}
