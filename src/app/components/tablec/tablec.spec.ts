import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TABLEC } from './tablec';

describe('TABLEC', () => {
  let component: TABLEC;
  let fixture: ComponentFixture<TABLEC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TABLEC]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TABLEC);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
