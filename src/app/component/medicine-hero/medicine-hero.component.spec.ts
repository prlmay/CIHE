import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicineHeroComponent } from './medicine-hero.component';

describe('MedicineHeroComponent', () => {
  let component: MedicineHeroComponent;
  let fixture: ComponentFixture<MedicineHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicineHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicineHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
