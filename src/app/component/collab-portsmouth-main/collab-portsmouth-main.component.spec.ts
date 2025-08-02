import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollabPortsmouthMainComponent } from './collab-portsmouth-main.component';

describe('CollabPortsmouthMainComponent', () => {
  let component: CollabPortsmouthMainComponent;
  let fixture: ComponentFixture<CollabPortsmouthMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollabPortsmouthMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollabPortsmouthMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
