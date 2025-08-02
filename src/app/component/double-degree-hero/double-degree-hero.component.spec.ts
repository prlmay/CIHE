import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoubleDegreeHeroComponent } from './double-degree-hero.component';

describe('DoubleDegreeHeroComponent', () => {
  let component: DoubleDegreeHeroComponent;
  let fixture: ComponentFixture<DoubleDegreeHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoubleDegreeHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoubleDegreeHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
