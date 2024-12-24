export interface IRequestsForTransfersDowngrades {
  readonly id: string;
  readonly requestNumber: string;
  readonly inventaryNumber: string;
  readonly issuingLegalPerson: string;
  readonly receivingLegalPerson: string;
  readonly requestDate: string;
  readonly state: string;
  readonly typeOfTransfer: string;
}
