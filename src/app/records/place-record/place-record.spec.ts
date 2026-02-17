import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaceRecord } from './place-record';

describe('PlaceRecord', () => {
  let component: PlaceRecord;
  let fixture: ComponentFixture<PlaceRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaceRecord]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlaceRecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
