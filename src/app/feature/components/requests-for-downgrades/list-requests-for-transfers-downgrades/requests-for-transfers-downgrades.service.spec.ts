import { TestBed } from '@angular/core/testing';

import { RequestsForTransfersDowngradesService } from './requests-for-transfers-downgrades.service';

describe('RequestsForTransfersDowngradesService', () => {
  let service: RequestsForTransfersDowngradesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RequestsForTransfersDowngradesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
