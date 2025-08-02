import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramsMedicineComponent } from './programs-medicine.component';

describe('ProgramsMedicineComponent', () => {
  let component: ProgramsMedicineComponent;
  let fixture: ComponentFixture<ProgramsMedicineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramsMedicineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramsMedicineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
