import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramsEnggComponent } from './programs-engg.component';

describe('ProgramsEnggComponent', () => {
  let component: ProgramsEnggComponent;
  let fixture: ComponentFixture<ProgramsEnggComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramsEnggComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramsEnggComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
