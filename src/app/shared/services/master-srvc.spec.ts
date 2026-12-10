import { TestBed } from '@angular/core/testing';

import { MasterSrvc } from './master-srvc';

describe('MasterSrvc', () => {
  let service: MasterSrvc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MasterSrvc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
