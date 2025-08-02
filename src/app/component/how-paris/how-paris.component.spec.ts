import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowParisComponent } from './how-paris.component';

describe('HowParisComponent', () => {
  let component: HowParisComponent;
  let fixture: ComponentFixture<HowParisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HowParisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HowParisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
