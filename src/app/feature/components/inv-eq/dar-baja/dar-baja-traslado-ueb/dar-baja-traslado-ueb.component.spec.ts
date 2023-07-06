import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DarBajaUebComponent } from './dar-baja-traslado-ueb.component';

describe('InvEqComponent', () => {
  let component: DarBajaUebComponent;
  let fixture: ComponentFixture<DarBajaUebComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DarBajaUebComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DarBajaUebComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
