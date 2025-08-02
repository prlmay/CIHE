import { ComponentFixture, TestBed } from '@angular/core/testing';

import { XpLiveMainComponent } from './xp-live-main.component';

describe('XpLiveMainComponent', () => {
  let component: XpLiveMainComponent;
  let fixture: ComponentFixture<XpLiveMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [XpLiveMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(XpLiveMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
