import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductFormCreateContainer } from './product-form-create-container';

describe('ProductFormCreateContainer', () => {
  let component: ProductFormCreateContainer;
  let fixture: ComponentFixture<ProductFormCreateContainer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFormCreateContainer],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductFormCreateContainer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
