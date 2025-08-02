import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeStriveComponent } from './home-strive.component';

describe('HomeStriveComponent', () => {
  let component: HomeStriveComponent;
  let fixture: ComponentFixture<HomeStriveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeStriveComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeStriveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
