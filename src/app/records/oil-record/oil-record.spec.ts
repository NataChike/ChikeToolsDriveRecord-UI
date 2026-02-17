import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OilRecord } from './oil-record';

describe('OilRecord', () => {
  let component: OilRecord;
  let fixture: ComponentFixture<OilRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OilRecord]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OilRecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
