// @Autor:Gianni Martinez
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActSitComponent } from './act-sit.component';

describe('ActSitComponent', () => {
  let component: ActSitComponent;
  let fixture: ComponentFixture<ActSitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ActSitComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ActSitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
