import { ComponentFixture, TestBed } from '@angular/core/testing';

import { XpLiveHeroComponent } from './xp-live-hero.component';

describe('XpLiveHeroComponent', () => {
  let component: XpLiveHeroComponent;
  let fixture: ComponentFixture<XpLiveHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [XpLiveHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(XpLiveHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
