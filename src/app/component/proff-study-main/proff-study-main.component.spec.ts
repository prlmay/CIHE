import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProffStudyMainComponent } from './proff-study-main.component';

describe('ProffStudyMainComponent', () => {
  let component: ProffStudyMainComponent;
  let fixture: ComponentFixture<ProffStudyMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProffStudyMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProffStudyMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
