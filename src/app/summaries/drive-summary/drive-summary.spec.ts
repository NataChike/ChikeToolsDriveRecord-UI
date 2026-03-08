import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriveSummary } from './drive-summary';

describe('DriveSummary', () => {
  let component: DriveSummary;
  let fixture: ComponentFixture<DriveSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriveSummary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DriveSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
