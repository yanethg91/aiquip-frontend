import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cg20Component } from './cg20.component';

describe('Cg20Component', () => {
  let component: Cg20Component;
  let fixture: ComponentFixture<Cg20Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cg20Component]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Cg20Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
