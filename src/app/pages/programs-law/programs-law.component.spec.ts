import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramsLawComponent } from './programs-law.component';

describe('ProgramsLawComponent', () => {
  let component: ProgramsLawComponent;
  let fixture: ComponentFixture<ProgramsLawComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramsLawComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramsLawComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
