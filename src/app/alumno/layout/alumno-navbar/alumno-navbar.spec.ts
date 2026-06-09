import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumnoNavbar } from './alumno-navbar';

describe('AlumnoNavbar', () => {
  let component: AlumnoNavbar;
  let fixture: ComponentFixture<AlumnoNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlumnoNavbar],
    }).compileComponents();

    fixture = TestBed.createComponent(AlumnoNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
