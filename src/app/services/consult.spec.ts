import { TestBed } from '@angular/core/testing';
import { Consult } from './consult';

describe('Consult', () => {
  let service: Consult;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Consult);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
