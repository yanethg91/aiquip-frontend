import { Pipe, PipeTransform } from '@angular/core';

/** RF-BAL-12: suma el valor mecanizado (pesos) de las líneas de actividad.
 *  Devuelve null cuando ninguna actividad tiene valor informado, para poder
 *  mostrar '—' en la tabla en lugar de 0. */
@Pipe({ name: 'valorSuma', standalone: true })
export class ValorSumaPipe implements PipeTransform {
  transform(
    rows: { [k: string]: unknown }[] | null | undefined,
    prop = 'valorMecanizado',
  ): number | null {
    if (!Array.isArray(rows)) return null;
    let suma = 0;
    let conValor = false;
    for (const r of rows) {
      const v = r?.[prop];
      if (v !== null && v !== undefined && v !== '') {
        suma += Number(v) || 0;
        conValor = true;
      }
    }
    return conValor ? Math.round(suma * 100) / 100 : null;
  }
}
