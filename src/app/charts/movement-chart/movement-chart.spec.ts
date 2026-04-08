import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriveChart } from './movement-chart';

describe('DriveChart', () => {
  let component: DriveChart;
  let fixture: ComponentFixture<DriveChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriveChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DriveChart);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
