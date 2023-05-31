// @Autor:Gianni Martinez
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EqGroupsComponent } from './eq-groups.component';

describe('EqGroupsComponent', () => {
  let component: EqGroupsComponent;
  let fixture: ComponentFixture<EqGroupsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EqGroupsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EqGroupsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
