import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollaborationXpLiveComponent } from './collaboration-xp-live.component';

describe('CollaborationXpLiveComponent', () => {
  let component: CollaborationXpLiveComponent;
  let fixture: ComponentFixture<CollaborationXpLiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollaborationXpLiveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollaborationXpLiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
