import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovalOfTransferComponent } from './approval-of-transfer.component';

describe('ApprovalOfTransferComponent', () => {
  let component: ApprovalOfTransferComponent;
  let fixture: ComponentFixture<ApprovalOfTransferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovalOfTransferComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ApprovalOfTransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
