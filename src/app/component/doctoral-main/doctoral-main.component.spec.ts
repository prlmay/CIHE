import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctoralMainComponent } from './doctoral-main.component';

describe('DoctoralMainComponent', () => {
  let component: DoctoralMainComponent;
  let fixture: ComponentFixture<DoctoralMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctoralMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctoralMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
