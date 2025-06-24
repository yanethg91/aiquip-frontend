import { FormControl } from '@angular/forms';
import { ILegalPerson } from './legalPerson.interface';

export interface ICreateFormUnsubscrbeForTransfer {
  saleValue: FormControl<string | null>;
  replacement: FormControl<string | null>;
  capRepair: FormControl<string | null>;
  applicantDirectorRol: FormControl<string | null>;
  applicantContRol: FormControl<string | null>;
  legalPerson: FormControl<ILegalPerson | undefined>;
  interestedDirectorRol: FormControl<string | null>;
  interestedContRol: FormControl<string | null>;
  reason: FormControl<string | null>;
}

export interface ICreateFormUnsubscrbeForTransferUEB {
  description: FormControl<string | null>; // Descripción
  operationDate: FormControl<string | null>; // Fecha de la operación
  legalPerson: FormControl<ILegalPerson | undefined>; // Entidad receptora
  direction: FormControl<string | null>; // Dirección
  receiverName: FormControl<string | null>; // Nombre del receptor
  receptionDate: FormControl<string | null>; // Fecha de recepción
  operationFoundation: FormControl<string | null>; // Fundamentación de la operación
  certifiesTech: FormControl<string | null>; // Técnico que certifica
  preparedBy: FormControl<string | null>; // Elaborado por
  preparedByDate: FormControl<string | null>; // Fecha de elaboración
  consecutiveNumber: FormControl<string | null>; // No. consecutivo
}

export interface ICreateFormUnsubscrbeForTransferUEBNoMicons {
  description: FormControl<string | null>; // Descripción
  operationDate: FormControl<string | null>; // Fecha de la operación
  legalPerson: FormControl<ILegalPerson | undefined>; // Entidad receptora
  direction: FormControl<string | null>; // Dirección
  receiverName: FormControl<string | null>; // Nombre del receptor
  receptionDate: FormControl<string | null>; // Fecha de recepción
  certifiesTech: FormControl<string | null>; // Técnico que certifica
  preparedBy: FormControl<string | null>; // Elaborado por
  preparedByDate: FormControl<string | null>; // Fecha de elaboración
}
