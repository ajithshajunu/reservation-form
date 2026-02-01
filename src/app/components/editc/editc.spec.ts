import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EDITC } from './editc';

describe('EDITC', () => {
  let component: EDITC;
  let fixture: ComponentFixture<EDITC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EDITC]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EDITC);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
