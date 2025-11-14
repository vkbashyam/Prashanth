import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentRequest, PaymentResponse, PaymentToken } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class InstaMedPaymentService {
  
  // InstaMed REST API endpoint
  // Development: Uses local proxy to avoid CORS issues
  // Sandbox: https://connect.instamed.com/rest/
  // Production: https://api.instamed.com/rest/
  private apiUrl = '/api/payment'; // Proxied endpoint for development
  private productionApiUrl = 'https://connect.instamed.com/rest/payment'; // Direct API endpoint
  private apiKey = 'df0dd57216e0411f822cb623560c8ed9'; // API Key
  private apiSecret = 'gxsbVJmiWRBQ3oQz'; // API Secret (used as Api-Secret header)
  private environment: 'development' | 'production' = 'development';
  
  // Outlet/Merchant configuration
  private outlet = {
    MerchantID: 'InstaMed',
    StoreID: '1',
    TerminalID: '1'
  };
  
  private getHttpOptions() {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'accept': 'application/json',
        'Api-Key': this.apiKey,
        'Api-Secret': this.apiSecret
      })
    };
  }

  constructor(private http: HttpClient) { }

  /**
   * Process one-time payment with ACH (Bank Account)
   * Reference: https://developers.instamed.com/consumer-payments/consumer-initiated/
   * 
   * Uses InstaMed REST API ACH endpoint for checking/savings account payments
   * Endpoint: POST /payment/ach
   */
  processACHPayment(paymentRequest: any): Observable<PaymentResponse> {
    // ACH (eCheck) payment for checking or savings account
    const achType = paymentRequest.accountType === 'checking' ? 'Checking' : 'Savings';
    
    const payload = {
      Outlet: this.outlet,
      Amount: paymentRequest.amount,
      PaymentMethod: 'ACH',
      BankAccount: {
        BankAccountType: achType,
        BankName: paymentRequest.bankName || '',
        AccountHolderName: paymentRequest.accountHolderName || '',
        RoutingNumber: paymentRequest.routingNumber || '',
        AccountNumber: paymentRequest.accountNumber || ''
      },
      Patient: {
        AccountNumber: paymentRequest.orderId || this.generateOrderId(),
        FirstName: (paymentRequest.customerName || '').split(' ')[0],
        LastName: (paymentRequest.customerName || '').split(' ')[1] || ''
      }
    };

    const endpoint = this.environment === 'development' 
      ? `${this.apiUrl}/ach`
      : `${this.productionApiUrl}/ach`;

    return this.http.post<PaymentResponse>(
      endpoint,
      payload,
      this.getHttpOptions()
    );
  }

  /**
   * Process one-time payment with Credit Card
   * Reference: https://developers.instamed.com/consumer-payments/consumer-initiated/
   * 
   * Uses InstaMed REST API Sale endpoint for credit/debit card payments
   * Endpoint: POST /payment/sale
   * PatientID used as AccountNumber in Patient object
   */
  processCardPayment(paymentRequest: PaymentRequest): Observable<PaymentResponse> {
    // Extract card info from payment request
    const cardNumber = paymentRequest.cardNumber || '5424180279791732'; // Test card
    const expiration = paymentRequest.cardExpDate || '05/35'; // MM/YY format
    const cvn = paymentRequest.cardVerificationNumber || '123';
    
    const payload = {
      Outlet: this.outlet,
      Amount: paymentRequest.amount, // Amount in dollars (not cents)
      PaymentMethod: 'Card',
      Card: {
        EntryMode: 'key',
        CardNumber: cardNumber,
        Expiration: expiration,
        CVN: cvn,
        CardHolderName: paymentRequest.customerName || '',
        CardHolderEmail: paymentRequest.customerEmail || '',
        IsCardDataEncrypted: false,
        IsEMVCapableDevice: false
      },
      BillingAddress: {
        Street1: paymentRequest.billingAddress || '',
        Street2: '',
        City: paymentRequest.billingCity || '',
        State: paymentRequest.billingState || '',
        Zip: paymentRequest.billingZip || ''
      },
      Patient: {
        AccountNumber: paymentRequest.orderId || this.generateOrderId(),
        FirstName: (paymentRequest.customerName || '').split(' ')[0],
        LastName: (paymentRequest.customerName || '').split(' ')[1] || ''
      }
    };

    const endpoint = this.environment === 'development' 
      ? `${this.apiUrl}/sale`
      : `${this.productionApiUrl}/sale`;

    return this.http.post<PaymentResponse>(
      endpoint,
      payload,
      this.getHttpOptions()
    );
  }

  /**
   * Process one-time payment (Auto-routes to correct endpoint)
   * Reference: https://developers.instamed.com/consumer-payments/consumer-initiated/
   * 
   * Routes to appropriate endpoint based on payment method:
   * - Card: POST /payment/sale (AccountNumber used instead of PatientID)
   * - ACH: POST /payment/ach (Checking/Savings account)
   */
  processOneTimePayment(paymentRequest: PaymentRequest): Observable<PaymentResponse> {
    // Determine payment method and route to correct endpoint
    if (paymentRequest.bankName || paymentRequest.routingNumber) {
      // Bank account payment (ACH/eCheck)
      return this.processACHPayment(paymentRequest);
    } else {
      // Credit card payment
      return this.processCardPayment(paymentRequest);
    }
  }
  tokenizePaymentMethod(paymentDetails: any): Observable<PaymentToken> {
    const payload = {
      Outlet: this.outlet,
      PaymentMethod: 'Card',
      Card: {
        EntryMode: 'key',
        CardNumber: paymentDetails.cardNumber,
        Expiration: paymentDetails.expiration,
        CVN: paymentDetails.cvn,
        CardHolderName: paymentDetails.cardHolderName,
        CardHolderEmail: paymentDetails.cardHolderEmail,
        IsCardDataEncrypted: false,
        IsEMVCapableDevice: false
      }
    };

    const endpoint = this.environment === 'development' 
      ? `${this.apiUrl}/tokenize`
      : `${this.productionApiUrl}/tokenize`;

    return this.http.post<PaymentToken>(
      endpoint,
      payload,
      this.getHttpOptions()
    );
  }

  /**
   * Get payment status
   * Endpoint: GET /payment/status
   */
  getPaymentStatus(transactionId: string): Observable<any> {
    const endpoint = this.environment === 'development' 
      ? `${this.apiUrl}/status`
      : `${this.productionApiUrl}/status`;

    return this.http.get(
      `${endpoint}?transactionId=${transactionId}`,
      this.getHttpOptions()
    );
  }

  /**
   * Process refund for a transaction
   * Endpoint: POST /payment/refund
   */
  refundPayment(transactionId: string, amount?: number): Observable<any> {
    const payload = {
      Outlet: this.outlet,
      TransactionID: transactionId,
      Amount: amount
    };

    const endpoint = this.environment === 'development' 
      ? `${this.apiUrl}/refund`
      : `${this.productionApiUrl}/refund`;

    return this.http.post(
      endpoint,
      payload,
      this.getHttpOptions()
    );
  }

  /**
   * Void a transaction (only for recent transactions)
   * Endpoint: POST /payment/void
   */
  voidTransaction(transactionId: string): Observable<any> {
    const payload = {
      Outlet: this.outlet,
      TransactionID: transactionId
    };

    const endpoint = this.environment === 'development' 
      ? `${this.apiUrl}/void`
      : `${this.productionApiUrl}/void`;

    return this.http.post(
      endpoint,
      payload,
      this.getHttpOptions()
    );
  }

  /**
   * Generate unique order ID
   */
  private generateOrderId(): string {
    return `ORD_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Set API credentials (can be called from component after authentication)
   */
  setCredentials(apiKey: string, apiSecret: string): void {
    this.apiKey = apiKey;
    this.apiSecret = apiSecret;
  }

  /**
   * Set environment (development or production)
   * In development, requests are proxied through localhost to avoid CORS issues
   * In production, direct API calls are made
   */
  setEnvironment(environment: 'development' | 'production'): void {
    this.environment = environment;
  }

  /**
   * Set API endpoint (for switching between sandbox and production)
   */
  setApiEndpoint(endpoint: string): void {
    this.productionApiUrl = endpoint;
  }
}
