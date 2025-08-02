import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LawHeroComponent } from './law-hero.component';

describe('LawHeroComponent', () => {
  let component: LawHeroComponent;
  let fixture: ComponentFixture<LawHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LawHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LawHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
