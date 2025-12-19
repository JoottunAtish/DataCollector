import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { passKeyGuard } from './pass-key-guard';

describe('passKeyGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => passKeyGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
