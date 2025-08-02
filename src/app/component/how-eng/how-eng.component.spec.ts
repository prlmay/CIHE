import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowEngComponent } from './how-eng.component';

describe('HowEngComponent', () => {
  let component: HowEngComponent;
  let fixture: ComponentFixture<HowEngComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowEngComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowEngComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
