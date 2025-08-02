import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctoralHeroComponent } from './doctoral-hero.component';

describe('DoctoralHeroComponent', () => {
  let component: DoctoralHeroComponent;
  let fixture: ComponentFixture<DoctoralHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctoralHeroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctoralHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
