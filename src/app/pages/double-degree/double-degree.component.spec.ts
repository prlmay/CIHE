import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoubleDegreeComponent } from './double-degree.component';

describe('DoubleDegreeComponent', () => {
  let component: DoubleDegreeComponent;
  let fixture: ComponentFixture<DoubleDegreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoubleDegreeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoubleDegreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
