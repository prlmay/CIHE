import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProffStudyHeroComponent } from './proff-study-hero.component';

describe('ProffStudyHeroComponent', () => {
  let component: ProffStudyHeroComponent;
  let fixture: ComponentFixture<ProffStudyHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProffStudyHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProffStudyHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
