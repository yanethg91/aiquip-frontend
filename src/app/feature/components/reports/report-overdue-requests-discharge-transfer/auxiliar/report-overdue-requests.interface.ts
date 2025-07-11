export interface IReportOverdueRequests {
  id: string;
  equipment: IReportRequestEquipment;
  requestDate: string;
  issuingLegalPerson: IReportRequestLegalPerson;
}

export interface IReportOverdueRequestsData {
  id: string;
  state: {
    name: string;
  };
  requestDate: string;
  equipment: {
    noInventary: string;
    technicalState: {
      initials: string;
    };
  };
  issuingLegalPerson: {
    name: string;
  };
}

export interface IReportRequestEquipment {
  readonly noInventary: number;
  readonly technicalState: IReportRequestTechStatus;
}

export interface IReportRequestTechStatus {
  readonly initials: string;
}

export interface IReportRequestLegalPerson {
  readonly name: string;
}
