import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramsManegementComponent } from './programs-manegement.component';

describe('ProgramsManegementComponent', () => {
  let component: ProgramsManegementComponent;
  let fixture: ComponentFixture<ProgramsManegementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramsManegementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramsManegementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
