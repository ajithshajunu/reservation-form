import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CARDC } from './cardc';

describe('CARDC', () => {
  let component: CARDC;
  let fixture: ComponentFixture<CARDC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CARDC]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CARDC);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
