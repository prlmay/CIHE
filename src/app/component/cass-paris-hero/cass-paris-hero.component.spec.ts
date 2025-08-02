import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CassParisHeroComponent } from './cass-paris-hero.component';

describe('CassParisHeroComponent', () => {
  let component: CassParisHeroComponent;
  let fixture: ComponentFixture<CassParisHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CassParisHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CassParisHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
