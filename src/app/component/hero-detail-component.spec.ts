import { TestBed } from '@angular/core/testing';

import { HeroDetailComponent } from './hero-detail-component';

describe('HeroDetailComponent', () => {
  let service: HeroDetailComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HeroDetailComponent);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
