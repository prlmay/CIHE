import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoubleDegreeOfferingComponent } from './double-degree-offering.component';

describe('DoubleDegreeOfferingComponent', () => {
  let component: DoubleDegreeOfferingComponent;
  let fixture: ComponentFixture<DoubleDegreeOfferingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoubleDegreeOfferingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoubleDegreeOfferingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
