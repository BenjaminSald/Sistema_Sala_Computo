import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumnoLayout } from './alumno-layout';

describe('AlumnoLayout', () => {
  let component: AlumnoLayout;
  let fixture: ComponentFixture<AlumnoLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlumnoLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(AlumnoLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
