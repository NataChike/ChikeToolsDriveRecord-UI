import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovementSummary } from './movement-summary';

describe('DriveSummary', () => {
  let component: MovementSummary;
  let fixture: ComponentFixture<MovementSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovementSummary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovementSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
