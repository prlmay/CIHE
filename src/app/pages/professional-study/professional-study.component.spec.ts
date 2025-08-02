import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfessionalStudyComponent } from './professional-study.component';

describe('ProfessionalStudyComponent', () => {
  let component: ProfessionalStudyComponent;
  let fixture: ComponentFixture<ProfessionalStudyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessionalStudyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfessionalStudyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
