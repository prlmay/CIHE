import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EngineeringHeroComponent } from './engineering-hero.component';

describe('EngineeringHeroComponent', () => {
  let component: EngineeringHeroComponent;
  let fixture: ComponentFixture<EngineeringHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EngineeringHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EngineeringHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
