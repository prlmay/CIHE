import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LawMainComponent } from './law-main.component';

describe('LawMainComponent', () => {
  let component: LawMainComponent;
  let fixture: ComponentFixture<LawMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LawMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LawMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
