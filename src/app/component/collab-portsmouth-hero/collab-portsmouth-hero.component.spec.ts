import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollabPortsmouthHeroComponent } from './collab-portsmouth-hero.component';

describe('CollabPortsmouthHeroComponent', () => {
  let component: CollabPortsmouthHeroComponent;
  let fixture: ComponentFixture<CollabPortsmouthHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollabPortsmouthHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollabPortsmouthHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
