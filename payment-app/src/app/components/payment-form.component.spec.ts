import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { PaymentFormComponent } from './payment-form.component';
import { InstaMedPaymentService } from '../../services/instamed-payment.service';

describe('PaymentFormComponent', () => {
  let component: PaymentFormComponent;
  let fixture: ComponentFixture<PaymentFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentFormComponent],
      imports: [ReactiveFormsModule, HttpClientTestingModule],
      providers: [InstaMedPaymentService]
    }).compileComponents();

    fixture = TestBed.createComponent(PaymentFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form', () => {
    expect(component.paymentForm).toBeDefined();
    expect(component.paymentForm.get('amount')).toBeDefined();
    expect(component.paymentForm.get('details')).toBeDefined();
  });

  it('should validate required fields', () => {
    const form = component.paymentForm;
    expect(form.valid).toBeFalsy();

    form.patchValue({
      amount: 99.99,
      details: 'Test payment',
      customerName: 'Test User',
      customerEmail: 'test@example.com'
    });

    expect(form.valid).toBeTruthy();
  });
});
