import { Injectable } from '@angular/core';
import { ILegalPersonFullData } from '@shared/interfaces/legalPerson.interface';
import { GET_DIRECT_CHILD_OF_NATION } from '@shared/querys/legalPeople.queries';
import { Apollo } from 'apollo-angular';
import { Observable, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LegalHierarchyService {
  constructor(private apollo: Apollo) {}

  // Consulta al backend el primer nodo ascendente que sea hijo directo de Nación desde una entidad legal dada.
  getDirectChildOfNacionFrom(id: string): Observable<ILegalPersonFullData> {
    return this.apollo
      .query<{ findDirectChildNacionFromBranch: ILegalPersonFullData }>({
        query: GET_DIRECT_CHILD_OF_NATION,
        variables: { id },
        fetchPolicy: 'network-only',
      })
      .pipe(map((res) => res.data.findDirectChildNacionFromBranch));
  }
}
