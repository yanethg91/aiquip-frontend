import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnsubscribeTranferUebNoMiconsComponent } from './unsubscribe-tranfer-ueb-no-micons.component';

describe('UnsubscribeTranferUebNoMiconsComponent', () => {
  let component: UnsubscribeTranferUebNoMiconsComponent;
  let fixture: ComponentFixture<UnsubscribeTranferUebNoMiconsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnsubscribeTranferUebNoMiconsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UnsubscribeTranferUebNoMiconsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
