import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovementRecord } from './movement-record';

describe('MontlyRecord', () => {
  let component: MovementRecord;
  let fixture: ComponentFixture<MovementRecord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovementRecord]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovementRecord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
