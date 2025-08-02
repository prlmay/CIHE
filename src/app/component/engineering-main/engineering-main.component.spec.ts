import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EngineeringMainComponent } from './engineering-main.component';

describe('EngineeringMainComponent', () => {
  let component: EngineeringMainComponent;
  let fixture: ComponentFixture<EngineeringMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EngineeringMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EngineeringMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
