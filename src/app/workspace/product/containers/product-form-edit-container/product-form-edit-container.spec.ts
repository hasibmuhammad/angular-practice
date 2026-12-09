import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductFormEditContainer } from './product-form-edit-container';

describe('ProductFormEditContainer', () => {
  let component: ProductFormEditContainer;
  let fixture: ComponentFixture<ProductFormEditContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFormEditContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductFormEditContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
