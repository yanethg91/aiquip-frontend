import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { gql } from 'apollo-angular';
import { Apollo } from 'apollo-angular';

/** RF-REP-12: cuadro SIE-C por categoría de taller. */
export interface ISieCCuadro {
  readonly categoria: 'B' | 'BC' | 'C';
  readonly entradas: number;
  readonly salidas: number;
  readonly equipos: number;
  readonly tiempoPromedioEnTallerDias?: number;
  readonly talleres: string[];
}

export interface ISieCReport {
  readonly year: string;
  readonly semestre: number;
  readonly cuadros: ISieCCuadro[];
  readonly totalEntradas: number;
  readonly totalSalidas: number;
}

export interface ISieCExport {
  readonly pdf?: string;
  readonly xls?: string;
}

const SIE_C_REPORT = gql`
  query sieCReport($year: String!, $semestre: Int!) {
    sieCReport(year: $year, semestre: $semestre) {
      year
      semestre
      totalEntradas
      totalSalidas
      cuadros {
        categoria
        entradas
        salidas
        equipos
        tiempoPromedioEnTallerDias
        talleres
      }
    }
  }
`;

const EXPORT_SIE_C = gql`
  mutation exportSieCReport($year: String!, $semestre: Int!, $entityName: String) {
    exportSieCReport(year: $year, semestre: $semestre, entityName: $entityName) {
      pdf
      xls
    }
  }
`;

/**
 * RF-REP-12: estadística de talleres B/BC/C para el informe estatal SIE-C
 * con exportación Excel/PDF vía el generador de reportes del backend.
 */
@Injectable()
export class SieCWorkshopsService {
  constructor(private apollo: Apollo) {}

  report(year: string, semestre: number): Observable<ISieCReport> {
    return this.apollo
      .watchQuery<{ sieCReport: ISieCReport }>({
        query: SIE_C_REPORT,
        variables: { year, semestre },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.sieCReport),
      );
  }

  export(year: string, semestre: number, entityName?: string): Observable<ISieCExport> {
    return this.apollo
      .mutate({
        mutation: EXPORT_SIE_C,
        variables: { year, semestre, entityName: entityName || null },
      })
      .pipe(
        take(1),
        map((data) => (data.data as { exportSieCReport: ISieCExport }).exportSieCReport),
      );
  }

  /** Descarga en el navegador un payload base64 (pdf/xls). */
  download(base64: string, fileName: string, mime: string): void {
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blob = new Blob([bytes], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  }
}
