import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DarBajaOtroOsdeComponent } from './dar-baja-traslado-otro-osde.component';

describe('InvEqComponent', () => {
  let component: DarBajaOtroOsdeComponent;
  let fixture: ComponentFixture<DarBajaOtroOsdeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DarBajaOtroOsdeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DarBajaOtroOsdeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
