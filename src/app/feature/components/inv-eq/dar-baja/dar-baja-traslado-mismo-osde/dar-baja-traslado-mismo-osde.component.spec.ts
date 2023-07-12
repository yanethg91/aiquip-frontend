import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DarBajaMismoOsdeComponent } from './dar-baja-traslado-mismo-osde.component';

describe('InvEqComponent', () => {
  let component: DarBajaMismoOsdeComponent;
  let fixture: ComponentFixture<DarBajaMismoOsdeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DarBajaMismoOsdeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DarBajaMismoOsdeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
