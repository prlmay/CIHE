import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollaborationPortsmouthComponent } from './collaboration-portsmouth.component';

describe('CollaborationPortsmouthComponent', () => {
  let component: CollaborationPortsmouthComponent;
  let fixture: ComponentFixture<CollaborationPortsmouthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollaborationPortsmouthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollaborationPortsmouthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
