import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GastosEditComponent } from './gastos-edit';

describe('GastosEdit', () => {
  let component: GastosEditComponent;
  let fixture: ComponentFixture<GastosEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GastosEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GastosEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
