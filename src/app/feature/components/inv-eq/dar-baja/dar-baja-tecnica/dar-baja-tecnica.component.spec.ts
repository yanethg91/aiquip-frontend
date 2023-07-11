import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DarBajaTecnicaComponent } from './dar-baja-tecnica.component';

describe('InvEqComponent', () => {
  let component: DarBajaTecnicaComponent;
  let fixture: ComponentFixture<DarBajaTecnicaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DarBajaTecnicaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DarBajaTecnicaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
