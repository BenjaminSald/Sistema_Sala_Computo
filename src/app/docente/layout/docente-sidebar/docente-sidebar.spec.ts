import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocenteSidebar } from './docente-sidebar';

describe('DocenteSidebar', () => {
  let component: DocenteSidebar;
  let fixture: ComponentFixture<DocenteSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocenteSidebar],
    }).compileComponents();

    fixture = TestBed.createComponent(DocenteSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
