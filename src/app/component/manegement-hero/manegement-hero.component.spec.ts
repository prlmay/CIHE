import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManegementHeroComponent } from './manegement-hero.component';

describe('ManegementHeroComponent', () => {
  let component: ManegementHeroComponent;
  let fixture: ComponentFixture<ManegementHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManegementHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManegementHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
