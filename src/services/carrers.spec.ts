import { TestBed } from '@angular/core/testing';

import { Carrers } from './carrers';

describe('Carrers', () => {
  let service: Carrers;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Carrers);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
