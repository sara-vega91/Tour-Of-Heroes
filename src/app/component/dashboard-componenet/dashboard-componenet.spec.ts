import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardComponenet } from './dashboard-componenet';

describe('DashboardComponenet', () => {
  let component: DashboardComponenet;
  let fixture: ComponentFixture<DashboardComponenet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponenet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardComponenet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
