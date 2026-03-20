import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtherCostRecord } from './other-cost-record';

describe('OtherCostRecord', () => {
  let component: OtherCostRecord;
  let fixture: ComponentFixture<OtherCostRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OtherCostRecord]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OtherCostRecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
