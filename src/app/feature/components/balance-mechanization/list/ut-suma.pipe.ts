import { Pipe, PipeTransform } from '@angular/core';

/** RF-BAL-12: suma una propiedad numérica de una lista de líneas de UT. */
@Pipe({ name: 'utSuma', standalone: true })
export class UtSumaPipe implements PipeTransform {
  transform(rows: { [k: string]: any }[] | null | undefined, prop: string): number {
    if (!Array.isArray(rows)) return 0;
    return Math.round(rows.reduce((s, r) => s + (Number(r?.[prop]) || 0), 0) * 100) / 100;
  }
}
