import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DarBajaEmpresaExternaComponent } from './dar-baja-traslado-empresa-externa.component';

describe('InvEqComponent', () => {
  let component: DarBajaEmpresaExternaComponent;
  let fixture: ComponentFixture<DarBajaEmpresaExternaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DarBajaEmpresaExternaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DarBajaEmpresaExternaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
