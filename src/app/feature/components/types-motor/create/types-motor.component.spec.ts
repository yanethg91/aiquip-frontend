// @Autor:Gianni Martinez
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypesMotorComponent } from './types-motor.component';

describe('ActSitComponent', () => {
  let component: TypesMotorComponent;
  let fixture: ComponentFixture<TypesMotorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TypesMotorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TypesMotorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
