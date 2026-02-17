import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FuelRecord } from './fuel-record';

describe('FuelRecord', () => {
  let component: FuelRecord;
  let fixture: ComponentFixture<FuelRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FuelRecord]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FuelRecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
