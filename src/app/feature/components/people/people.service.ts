import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';

import { BehaviorSubject, filter, map, take } from 'rxjs';

import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IPeople } from './interfaces/people.interface';
import { IPeopleCreate } from './interfaces/people-create.interface';
import { IPeopleUpdate } from './interfaces/people-update.interface';
import {
  CREATE_PEOPLE,
  GET_ALL_PEOPLE,
  GET_ALL_PEOPLE_WITH_DESCENDANTS,
  REMOVE_PEOPLE,
  UPDATE_PEOPLE,
} from './people.queries';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { IRawJsonData } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfer-downgrades-approve.interface';

@Injectable()
export class PeopleService implements IServeData<IPeople> {
  private _legalPersonId: string | undefined = undefined;

  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
    private httpClient: HttpClient,
  ) {
    this.loadLegalPersonIdFromJson();
  }

  loadStaticJson(): Observable<IRawJsonData> {
    return this.httpClient.get<IRawJsonData>('assets/json/data-test.json', {
      headers: new HttpHeaders({
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
      }),
    });
  }

  transformJsonDataToStringId(rawData: IRawJsonData): string {
    return rawData.legalPersonDetails.id;
  }

  loadLegalPersonIdFromJson() {
    this.loadStaticJson()
      .pipe(
        map((rawData) => this.transformJsonDataToStringId(rawData)),
        take(1),
      )
      .subscribe({
        next: (legalPersonId) => (this._legalPersonId = legalPersonId),
        error: (err) => {
          console.log('Error cargando el id de la entidad... ', err);
        },
      });
  }

  waitUntilReady() {
    if (this._legalPersonId) return;

    this.loadStaticJson()
      .pipe(
        map((rawData) => this.transformJsonDataToStringId(rawData)),
        take(1),
      )
      .toPromise()
      .then((id) => {
        this._legalPersonId = id;
      })
      .catch((err) => {
        console.error('Error cargando el ID de la entidad', err);
        throw err;
      });
  }

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IPeople>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    //return this.getPeople(page);
    return this.getAllWithDescendants(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IPeople | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_PEOPLE,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getPersonPosition: IPaginateOutDTO<IPeople>;
            }
          ).getPersonPosition.items[0];
        }),
      );
  }

  getAllWithDescendants(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IPeople>> {
    return this.apollo
      .watchQuery<{
        findAllPersonPositionPaginationWithDescendants: IPaginateOutDTO<IPeople>;
      }>({
        query: GET_ALL_PEOPLE_WITH_DESCENDANTS,
        variables: {
          page,
          legalPersonId: '00044039-8380-4be6-8f25-3c3ba0457205',
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          const transformedData: IPeople[] = [];
          for (const datum of data.data
            .findAllPersonPositionPaginationWithDescendants.items) {
            transformedData.push({
              id: datum.id,
              name: datum.name,
              position: datum.position,
              legalPerson: datum.legalPerson || {
                id: '',
                name: 'Sin establecer',
              },
            });
          }

          const result: IPaginateOutDTO<IPeople> = {
            count: transformedData.length,
            items: transformedData,
          };

          console.log('Resultado: ', result);
          return result;
        }),
      );
  }

  getPeople(page: IPaginateDTO): Observable<IPaginateOutDTO<IPeople>> {
    return this.apollo
      .watchQuery<{ getPersonPosition: IPaginateOutDTO<IPeople> }>({
        query: GET_ALL_PEOPLE,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          const transformedData: IPeople[] = [];
          for (const datum of data.data.getPersonPosition.items) {
            transformedData.push({
              id: datum.id,
              name: datum.name,
              position: datum.position,
              legalPerson: datum.legalPerson || {
                id: '',
                name: 'Sin establecer',
              },
            });
          }

          const result: IPaginateOutDTO<IPeople> = {
            count: transformedData.length,
            items: transformedData,
          };

          console.log('Resultado: ', result);
          return result;
          //return data.data.getPersonPosition;
        }),
      );
  }

  createPeople(people: IPeopleCreate): Observable<unknown> {
    if (!this._legalPersonId) {
      console.log('Error al cargar el id de la entidad...');
      throw new Error('El id de la entidad no se cargó correctamente...');
    }
    people.legalPersonId = this._legalPersonId;
    console.log('Este es el objeto', people);
    return this.apollo.mutate({
      mutation: CREATE_PEOPLE,
      variables: {
        input: people,
      },
    });
  }

  updatePeople(people: IPeopleUpdate): Observable<unknown> {
    if (!this._legalPersonId) {
      console.log('Error al cargar el id de la entidad...');
      throw new Error('El id de la entidad no se cargó correctamente...');
    }
    people.legalPersonId = this._legalPersonId;
    console.log('Este es el objeto a actualizar', people);
    return this.apollo.mutate({
      mutation: UPDATE_PEOPLE,
      variables: {
        input: people,
      },
    });
  }

  deletePeople(peoplesIds: string[]) {
    if (!this._legalPersonId) {
      console.log('Error al cargar el id de la entidad...');
      throw new Error('El id de la entidad no se cargó correctamente...');
    }

    console.log('Estos son los ids a eliminar', peoplesIds);
    return this.apollo.mutate({
      mutation: REMOVE_PEOPLE,
      variables: {
        ids: peoplesIds,
        legalPersonId: this._legalPersonId,
      },
    });
  }
}
