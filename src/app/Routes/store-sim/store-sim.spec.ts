import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoreSim } from './store-sim';

describe('StoreSim', () => {
  let component: StoreSim;
  let fixture: ComponentFixture<StoreSim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreSim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoreSim);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
