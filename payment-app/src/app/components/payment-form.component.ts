import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InstaMedPaymentService } from '../../services/instamed-payment.service';
import { PaymentRequest } from '../../models/payment.model';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.scss']
})
export class PaymentFormComponent implements OnInit {
  
  paymentForm!: FormGroup;
  isLoading = false;
  paymentSuccess = false;
  paymentError = '';
  transactionId = '';

  constructor(
    private formBuilder: FormBuilder,
    private paymentService: InstaMedPaymentService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.paymentForm = this.formBuilder.group({
      amount: ['', [Validators.required, Validators.min(0.01)]],
      details: ['', [Validators.required, Validators.minLength(5)]],
      currency: ['USD', Validators.required],
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      customerEmail: ['', [Validators.required, Validators.email]],
      orderId: ['']
    });
  }

  /**
   * Handle payment submission
   */
  onPaymentSubmit(): void {
    if (this.paymentForm.invalid) {
      this.paymentError = 'Please fill in all required fields correctly';
      return;
    }

    this.isLoading = true;
    this.paymentError = '';
    this.paymentSuccess = false;

    const paymentRequest: PaymentRequest = {
      amount: parseFloat(this.paymentForm.get('amount')?.value),
      details: this.paymentForm.get('details')?.value,
      currency: this.paymentForm.get('currency')?.value,
      customerName: this.paymentForm.get('customerName')?.value,
      customerEmail: this.paymentForm.get('customerEmail')?.value,
      orderId: this.paymentForm.get('orderId')?.value || undefined
    };

    this.paymentService.processOneTimePayment(paymentRequest).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          this.paymentSuccess = true;
          this.transactionId = response.transactionId || '';
          this.resetForm();
        } else {
          this.paymentError = response.message || 'Payment processing failed';
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.paymentError = error.error?.message || 'An error occurred during payment processing';
        console.error('Payment error:', error);
      }
    });
  }

  /**
   * Reset form fields
   */
  resetForm(): void {
    this.paymentForm.reset({
      currency: 'USD'
    });
  }

  /**
   * Close success message
   */
  closeSuccessMessage(): void {
    this.paymentSuccess = false;
  }

  /**
   * Format amount for display
   */
  getFormattedAmount(): string {
    const amount = this.paymentForm.get('amount')?.value;
    return amount ? `$${parseFloat(amount).toFixed(2)}` : '$0.00';
  }
}
