import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollaborationCassParisComponent } from './collaboration-cass-paris.component';

describe('CollaborationCassParisComponent', () => {
  let component: CollaborationCassParisComponent;
  let fixture: ComponentFixture<CollaborationCassParisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollaborationCassParisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollaborationCassParisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
