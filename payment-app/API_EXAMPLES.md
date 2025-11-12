// API Usage Examples for InstaMed Payment Gateway

// ============================================
// Example 1: Process One-Time Payment
// ============================================

import { PaymentRequest } from './app/models/payment.model';
import { InstaMedPaymentService } from './app/services/instamed-payment.service';

// In your component
constructor(private paymentService: InstaMedPaymentService) {}

// Create payment request
const paymentRequest: PaymentRequest = {
  amount: 99.99,
  details: 'Invoice #INV-2025-001 - Monthly Subscription',
  currency: 'USD',
  customerEmail: 'customer@example.com',
  customerName: 'John Doe',
  orderId: 'ORDER_2025_001'
};

// Process payment
this.paymentService.processOneTimePayment(paymentRequest).subscribe({
  next: (response) => {
    if (response.success) {
      console.log('Payment successful!');
      console.log('Transaction ID:', response.transactionId);
      console.log('Message:', response.message);
      
      // Display success message to user
      // Redirect to confirmation page
      // Store transaction record
    } else {
      console.error('Payment failed:', response.message);
    }
  },
  error: (error) => {
    console.error('API Error:', error);
    // Display error message to user
    // Log error for debugging
  }
});

// ============================================
// Example 2: Tokenize Payment Method (Save Card)
// ============================================

const paymentDetails = {
  type: 'credit_card',
  cardNumber: '4111111111111111',  // Test card number
  expiryMonth: '12',
  expiryYear: '2025',
  cvv: '123'
};

this.paymentService.tokenizePaymentMethod(paymentDetails).subscribe({
  next: (token) => {
    console.log('Payment method tokenized!');
    console.log('Token:', token.token);
    console.log('Type:', token.type);
    console.log('Expires:', token.expiresAt);
    
    // Store token securely
    // Use for future transactions
  },
  error: (error) => {
    console.error('Tokenization failed:', error);
  }
});

// ============================================
// Example 3: Get Payment Status
// ============================================

const transactionId = 'TXN_1234567890';

this.paymentService.getPaymentStatus(transactionId).subscribe({
  next: (status) => {
    console.log('Payment Status:', status.status);
    console.log('Amount:', status.amount);
    console.log('Currency:', status.currency);
    console.log('Timestamp:', status.timestamp);
  },
  error: (error) => {
    console.error('Failed to get payment status:', error);
  }
});

// ============================================
// Example 4: Set API Key Dynamically
// ============================================

// Useful when API key is obtained after authentication
const apiKey = 'sk_test_your_api_key_here';
this.paymentService.setApiKey(apiKey);

// ============================================
// Example 5: Get Available Payment Methods
// ============================================

this.paymentService.getAvailablePaymentMethods().subscribe({
  next: (methods) => {
    console.log('Available payment methods:');
    methods.forEach((method) => {
      console.log(`- ${method.name} (${method.type})`);
    });
  },
  error: (error) => {
    console.error('Failed to get payment methods:', error);
  }
});

// ============================================
// Example 6: Error Handling with Retry
// ============================================

import { retry } from 'rxjs/operators';

this.paymentService.processOneTimePayment(paymentRequest)
  .pipe(
    retry(3)  // Retry 3 times on failure
  )
  .subscribe({
    next: (response) => {
      // Handle success
    },
    error: (error) => {
      console.error('Payment failed after retries:', error);
    }
  });

// ============================================
// Example 7: Payment with Additional Data
// ============================================

const enhancedPaymentRequest: PaymentRequest = {
  amount: 199.99,
  details: 'Order #ORD-2025-500 - Professional Services',
  currency: 'EUR',
  customerEmail: 'client@company.com',
  customerName: 'Jane Smith',
  orderId: 'ORD_2025_500'  // Custom order ID for tracking
};

this.paymentService.processOneTimePayment(enhancedPaymentRequest).subscribe({
  next: (response) => {
    if (response.success) {
      // Save transaction details
      const transactionRecord = {
        transactionId: response.transactionId,
        amount: enhancedPaymentRequest.amount,
        currency: enhancedPaymentRequest.currency,
        customer: enhancedPaymentRequest.customerEmail,
        details: enhancedPaymentRequest.details,
        timestamp: new Date(),
        status: 'completed'
      };
      
      // Store in database
      console.log('Transaction Record:', transactionRecord);
    }
  },
  error: (error) => {
    // Handle error
  }
});

// ============================================
// Example 8: Form Component Integration
// ============================================

// In payment-form.component.ts
onPaymentSubmit(): void {
  if (this.paymentForm.valid) {
    const paymentRequest: PaymentRequest = {
      amount: this.paymentForm.value.amount,
      details: this.paymentForm.value.details,
      currency: this.paymentForm.value.currency,
      customerEmail: this.paymentForm.value.customerEmail,
      customerName: this.paymentForm.value.customerName
    };

    this.isLoading = true;

    this.paymentService.processOneTimePayment(paymentRequest).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          this.paymentSuccess = true;
          this.transactionId = response.transactionId || '';
          this.resetForm();
        } else {
          this.paymentError = response.message;
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.paymentError = error.error?.message || 'Payment processing failed';
      }
    });
  }
}

// ============================================
// Example 9: Different Currency Processing
// ============================================

// USD Payment
const usdPayment: PaymentRequest = {
  amount: 100.00,
  currency: 'USD',
  details: 'USD Transaction',
  customerEmail: 'user@example.com',
  customerName: 'User Name'
};

// EUR Payment
const eurPayment: PaymentRequest = {
  amount: 85.00,
  currency: 'EUR',
  details: 'EUR Transaction',
  customerEmail: 'user@example.com',
  customerName: 'User Name'
};

// Process either payment
this.paymentService.processOneTimePayment(usdPayment).subscribe({
  next: (response) => console.log('USD Payment:', response),
  error: (error) => console.error('USD Payment Error:', error)
});

this.paymentService.processOneTimePayment(eurPayment).subscribe({
  next: (response) => console.log('EUR Payment:', response),
  error: (error) => console.error('EUR Payment Error:', error)
});

// ============================================
// Example 10: Complete Payment Workflow
// ============================================

completePaymentWorkflow(amount: number, details: string, customerInfo: any) {
  // Step 1: Validate input
  if (!amount || amount <= 0) {
    console.error('Invalid amount');
    return;
  }

  // Step 2: Create payment request
  const paymentRequest: PaymentRequest = {
    amount: amount,
    details: details,
    currency: 'USD',
    customerEmail: customerInfo.email,
    customerName: customerInfo.name,
    orderId: `ORDER_${Date.now()}`
  };

  // Step 3: Process payment
  this.paymentService.processOneTimePayment(paymentRequest).subscribe({
    next: (response) => {
      // Step 4: Handle success
      if (response.success) {
        console.log('✓ Payment processed successfully');
        console.log('Transaction ID:', response.transactionId);
        
        // Step 5: Save transaction
        this.saveTransaction({
          transactionId: response.transactionId,
          orderId: paymentRequest.orderId,
          amount: amount,
          customer: customerInfo,
          timestamp: new Date(),
          status: 'success'
        });
        
        // Step 6: Notify user
        this.notifyPaymentSuccess(response.transactionId);
      } else {
        console.error('✗ Payment failed:', response.message);
        this.notifyPaymentFailure(response.message);
      }
    },
    error: (error) => {
      // Step 7: Handle error
      console.error('✗ Payment error:', error);
      this.notifyPaymentError(error.message);
    }
  });
}

// ============================================
// API Response Types
// ============================================

/*
PaymentResponse:
{
  success: boolean;
  transactionId?: string;
  message: string;
  paymentToken?: string;
}

PaymentToken:
{
  token: string;
  type: string;
  expiresAt?: string;
}

PaymentRequest:
{
  amount: number;
  details: string;
  currency?: string;
  orderId?: string;
  customerEmail?: string;
  customerName?: string;
}
*/

// ============================================
// Test Credentials (Development)
// ============================================

/*
Test Credit Card: 4111111111111111
Expiry: 12/25
CVV: 123

Test Amounts:
- 99.99: Successful payment
- 123.45: Payment declined
- 999.99: Network error simulation
*/
