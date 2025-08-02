import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CassParisMainComponent } from './cass-paris-main.component';

describe('CassParisMainComponent', () => {
  let component: CassParisMainComponent;
  let fixture: ComponentFixture<CassParisMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CassParisMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CassParisMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
