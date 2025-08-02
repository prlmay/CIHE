import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainBlockFormComponent } from './main-block-form.component';

describe('MainBlockFormComponent', () => {
  let component: MainBlockFormComponent;
  let fixture: ComponentFixture<MainBlockFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainBlockFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainBlockFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
