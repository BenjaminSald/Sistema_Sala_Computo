import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumnoSidebar } from './alumno-sidebar';

describe('AlumnoSidebar', () => {
  let component: AlumnoSidebar;
  let fixture: ComponentFixture<AlumnoSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlumnoSidebar],
    }).compileComponents();

    fixture = TestBed.createComponent(AlumnoSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
