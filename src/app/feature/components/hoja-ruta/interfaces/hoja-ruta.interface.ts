/** RF-EXP-11: Hoja de Ruta de transporte (cuadros I-IV). */
export interface IHojaRutaFila {
  readonly descripcion?: string | null;
  readonly distTiro?: number | null;
  readonly viajes?: number | null;
  readonly produccion?: number | null;
  readonly tiempoEstacionado?: number | null;
  readonly tiempoMovimiento?: number | null;
  readonly tiempoLimpieza?: number | null;
  readonly kmRecorridos?: number | null;
  readonly hrasProd?: number | null;
}

export interface IHojaRutaVehiculo {
  readonly numero?: string | null;
  readonly tipo?: string | null;
  readonly marca?: string | null;
  readonly capacidad?: number | null;
  readonly chapa?: string | null;
}

export interface IHojaRuta {
  readonly id: string;
  readonly entityCode?: string | null;
  readonly year?: string | null;
  readonly month?: string | null;
  readonly brigade?: string | null;
  readonly vehiculo?: IHojaRutaVehiculo | null;
  readonly filas: IHojaRutaFila[];
}

export interface IHojaRutaCuadroI {
  readonly viajesTotal: number;
  readonly produccionTotal: number;
  readonly produccionPorCapacidad: number | null;
  readonly filas: number;
}

export interface IHojaRutaCuadroII {
  readonly horasProduccion: number;
  readonly tiempoEstacionado: number;
  readonly tiempoMovimiento: number;
  readonly tiempoLimpieza: number;
  readonly tiempoTotal: number;
}

export interface IHojaRutaCuadroIII {
  readonly kmRecorridos: number;
  readonly distTiroPromedio: number | null;
  readonly kmPorHoraProductiva: number | null;
}

export interface IHojaRutaCuadroIV {
  readonly toneladasKm: number;
  readonly kmPorViaje: number | null;
  readonly tonPorViaje: number | null;
  readonly usoJornada: number | null;
}

export interface IHojaRutaResumen {
  readonly year: string;
  readonly month?: string | null;
  readonly entityCode?: string | null;
  readonly hojas: number;
  readonly filas: number;
  readonly cuadroI: IHojaRutaCuadroI;
  readonly cuadroII: IHojaRutaCuadroII;
  readonly cuadroIII: IHojaRutaCuadroIII;
  readonly cuadroIV: IHojaRutaCuadroIV;
}
