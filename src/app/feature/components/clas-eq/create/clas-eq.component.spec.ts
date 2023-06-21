import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClasEqComponent } from './clas-eq.component';

describe('ClasEqComponent', () => {
  let component: ClasEqComponent;
  let fixture: ComponentFixture<ClasEqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClasEqComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ClasEqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
