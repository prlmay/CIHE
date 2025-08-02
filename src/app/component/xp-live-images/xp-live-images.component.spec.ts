import { ComponentFixture, TestBed } from '@angular/core/testing';

import { XpLiveImagesComponent } from './xp-live-images.component';

describe('XpLiveImagesComponent', () => {
  let component: XpLiveImagesComponent;
  let fixture: ComponentFixture<XpLiveImagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [XpLiveImagesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(XpLiveImagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
