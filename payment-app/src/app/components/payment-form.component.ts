import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InstaMedPaymentService } from '../services/instamed-payment.service';
import { PaymentRequest } from '../models/payment.model';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.scss']
})
export class PaymentFormComponent implements OnInit {
  
  paymentForm!: FormGroup;
  enrollmentForm!: FormGroup;
  paymentTypeForm!: FormGroup;
  isLoading = false;
  paymentSuccess = false;
  paymentError = '';
  transactionId = '';
  responseData: any = null;
  authorizationNumber = '';
  submitted = false;
  
  // Hardcoded person details
  personDetails = {
    name: 'John Michael',
    email: 'john.michael@example.com',
    phone: '(215) 555-0147'
  };
  
  // Step management
  currentStep: number = 1;
  totalSteps: number = 3;
  steps = [
    { id: 1, label: 'Enrollment Type', completed: false },
    { id: 2, label: 'Payment Type', completed: false },
    { id: 3, label: 'Payment Details', completed: false }
  ];

  constructor(
    private formBuilder: FormBuilder,
    private paymentService: InstaMedPaymentService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.initializeEnrollmentForm();
    this.initializePaymentTypeForm();
    this.setupPaymentMethodListener();
  }

  initializeEnrollmentForm(): void {
    this.enrollmentForm = this.formBuilder.group({
      enrollmentType: ['open', Validators.required]
    });
  }

  initializePaymentTypeForm(): void {
    this.paymentTypeForm = this.formBuilder.group({
      paymentType: ['oneTime', Validators.required]
    });
  }

  initializeForm(): void {
    this.paymentForm = this.formBuilder.group({
      amount: [''],
      details: [''],
      currency: ['USD'],
      paymentMethod: ['card'],
      accountType: ['checking'],
      bankName: [''],
      accountHolderName: [''],
      routingNumber: [''],
      accountNumber: [''],
      cardNumber: [''],
      cardExpDate: [''],
      cardVerificationNumber: [''],
      billingAddress: [''],
      billingCity: [''],
      billingState: [''],
      billingZip: ['']
    });
  }

  /**
   * Setup payment method change listener for dynamic validation
   */
  setupPaymentMethodListener(): void {
    this.paymentForm.get('paymentMethod')?.valueChanges.subscribe((method: string) => {
      // No validation - just accept the value
    });
  }

  /**
   * Navigate to next step
   */
  nextStep(): void {
    if (this.isCurrentStepValid()) {
      this.steps[this.currentStep - 1].completed = true;
      if (this.currentStep < this.totalSteps) {
        this.currentStep++;
        this.paymentError = '';
      }
    } else {
      this.paymentError = 'Please complete this step before proceeding';
    }
  }

  /**
   * Navigate to previous step
   */
  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.paymentError = '';
    }
  }

  /**
   * Check if current step is valid
   */
  isCurrentStepValid(): boolean {
    switch (this.currentStep) {
      case 1:
        return this.enrollmentForm.valid;
      case 2:
        return this.paymentTypeForm.valid;
      case 3:
        return this.paymentForm.valid;
      default:
        return false;
    }
  }

  /**
   * Go to specific step
   */
  goToStep(step: number): void {
    if (step <= this.currentStep || this.steps[step - 2]?.completed) {
      this.currentStep = step;
      this.paymentError = '';
    }
  }

  /**
   * Handle payment submission
   */
  onPaymentSubmit(): void {
    this.submitted = true;
    
    this.isLoading = true;
    this.paymentError = '';
    this.paymentSuccess = false;
    this.responseData = null;

    const paymentRequest: PaymentRequest = {
      amount: parseFloat(this.paymentForm.get('amount')?.value) || 0,
      details: this.paymentForm.get('details')?.value || '',
      currency: this.paymentForm.get('currency')?.value || 'USD',
      customerName: this.personDetails.name,
      customerEmail: this.personDetails.email,
      orderId: this.generateOrderId(),
      cardNumber: this.paymentForm.get('cardNumber')?.value,
      cardholderName: this.personDetails.name,
      cardExpDate: this.paymentForm.get('cardExpDate')?.value,
      cardVerificationNumber: this.paymentForm.get('cardVerificationNumber')?.value,
      billingAddress: this.paymentForm.get('billingAddress')?.value,
      billingCity: this.paymentForm.get('billingCity')?.value,
      billingState: this.paymentForm.get('billingState')?.value,
      billingZip: this.paymentForm.get('billingZip')?.value,
      bankName: this.paymentForm.get('bankName')?.value,
      accountHolderName: this.personDetails.name,
      routingNumber: this.paymentForm.get('routingNumber')?.value,
      accountNumber: this.paymentForm.get('accountNumber')?.value,
      accountType: this.paymentForm.get('accountType')?.value
    };

    this.paymentService.processOneTimePayment(paymentRequest).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        this.responseData = response;
        
        // Check if payment was approved (ResponseCode 000 = APPROVAL, TransactionStatus C = Complete)
        if (response.ResponseCode === '000' && response.TransactionStatus === 'C') {
          this.paymentSuccess = true;
          this.transactionId = response.TransactionID || '';
          this.authorizationNumber = response.AuthorizationNumber || '';
          this.resetForm();
          this.currentStep = 1; // Reset to first step
          this.submitted = false; // Reset submitted flag
        } else {
          this.paymentError = response.ResponseMessage || 'Payment processing failed';
        }
      },
      error: (error: any) => {
        this.isLoading = false;
        this.paymentError = error.error?.ResponseMessage || error.error?.message || 'An error occurred during payment processing';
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

  /**
   * Get enrollment type label
   */
  getEnrollmentTypeLabel(): string {
    const type = this.enrollmentForm.get('enrollmentType')?.value;
    return type === 'open' ? 'Open Enrollment' : 'Special Enrollment';
  }

  /**
   * Get payment type label
   */
  getPaymentTypeLabel(): string {
    const type = this.paymentTypeForm.get('paymentType')?.value;
    return type === 'autoPay' ? 'Auto Pay' : 'One Time Payment';
  }

  /**
   * Check if this is payment method card
   */
  isCardPayment(): boolean {
    return this.paymentForm.get('paymentMethod')?.value === 'card';
  }

  /**
   * Check if this is payment method bank
   */
  isBankPayment(): boolean {
    return this.paymentForm.get('paymentMethod')?.value === 'bank';
  }

  /**
   * Check if step is completed
   */
  isStepCompleted(step: number): boolean {
    return step < this.currentStep || this.steps[step - 1]?.completed;
  }

  /**
   * Check if step can be accessed
   */
  canAccessStep(step: number): boolean {
    return step <= this.currentStep || this.steps[step - 2]?.completed;
  }

  /**
   * Generate a unique order ID
   */
  generateOrderId(): string {
    return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }
}
