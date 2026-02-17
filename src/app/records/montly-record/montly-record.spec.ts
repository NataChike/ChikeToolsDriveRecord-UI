import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MontlyRecord } from './montly-record';

describe('MontlyRecord', () => {
  let component: MontlyRecord;
  let fixture: ComponentFixture<MontlyRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MontlyRecord]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MontlyRecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
