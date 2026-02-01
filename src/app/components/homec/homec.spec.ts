import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HOMEC } from './homec';

describe('HOMEC', () => {
  let component: HOMEC;
  let fixture: ComponentFixture<HOMEC>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HOMEC]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HOMEC);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
