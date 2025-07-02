import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovalOfTechnicalDowngradeComponent } from './approval-of-technical-downgrade.component';

describe('ApprovalOfTechnicalDowngradeComponent', () => {
  let component: ApprovalOfTechnicalDowngradeComponent;
  let fixture: ComponentFixture<ApprovalOfTechnicalDowngradeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovalOfTechnicalDowngradeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ApprovalOfTechnicalDowngradeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
