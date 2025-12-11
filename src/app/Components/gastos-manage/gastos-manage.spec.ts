import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GastosManageComponent } from './gastos-manage';

describe('GastosManage', () => {
  let component: GastosManageComponent;
  let fixture: ComponentFixture<GastosManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GastosManageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GastosManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
