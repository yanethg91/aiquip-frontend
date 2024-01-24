import { TestBed } from '@angular/core/testing';

import { InventaryEquipmentService } from './inventary-equipment.service';

describe('InventaryEquipmentService', () => {
  let service: InventaryEquipmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InventaryEquipmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
