import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Verasistentes } from './verasistentes';

describe('Verasistentes', () => {
  let component: Verasistentes;
  let fixture: ComponentFixture<Verasistentes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Verasistentes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Verasistentes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
