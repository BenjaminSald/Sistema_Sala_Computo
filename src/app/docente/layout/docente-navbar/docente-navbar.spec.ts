import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocenteNavbar } from './docente-navbar';

describe('DocenteNavbar', () => {
  let component: DocenteNavbar;
  let fixture: ComponentFixture<DocenteNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocenteNavbar],
    }).compileComponents();

    fixture = TestBed.createComponent(DocenteNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
