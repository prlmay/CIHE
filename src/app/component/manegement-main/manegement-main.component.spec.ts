import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManegementMainComponent } from './manegement-main.component';

describe('ManegementMainComponent', () => {
  let component: ManegementMainComponent;
  let fixture: ComponentFixture<ManegementMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManegementMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManegementMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
