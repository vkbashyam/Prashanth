import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentRequest, PaymentResponse, PaymentToken } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class InstaMedPaymentService {
  
  private apiUrl = 'https://api.instamed.com'; // Replace with actual API endpoint
  private apiKey = 'YOUR_API_KEY'; // Replace with your actual API key
  
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`
    })
  };

  constructor(private http: HttpClient) { }

  /**
   * Process one-time payment
   * Reference: https://developers.instamed.com/consumer-payments/consumer-initiated/
   */
  processOneTimePayment(paymentRequest: PaymentRequest): Observable<PaymentResponse> {
    const payload = {
      amount: paymentRequest.amount,
      currency: paymentRequest.currency || 'USD',
      description: paymentRequest.details,
      orderId: paymentRequest.orderId || this.generateOrderId(),
      customerEmail: paymentRequest.customerEmail,
      customerName: paymentRequest.customerName,
      paymentType: 'one_time'
    };

    return this.http.post<PaymentResponse>(
      `${this.apiUrl}/v1/payments`,
      payload,
      this.httpOptions
    );
  }

  /**
   * Tokenize payment method without processing transaction
   * Reference: https://developers.instamed.com/consumer-payments/tokenize-payment-method/
   */
  tokenizePaymentMethod(paymentDetails: any): Observable<PaymentToken> {
    const payload = {
      paymentMethod: paymentDetails,
      tokenize: true
    };

    return this.http.post<PaymentToken>(
      `${this.apiUrl}/v1/payment-methods/tokenize`,
      payload,
      this.httpOptions
    );
  }

  /**
   * Get payment status
   */
  getPaymentStatus(transactionId: string): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/v1/payments/${transactionId}`,
      this.httpOptions
    );
  }

  /**
   * Get available payment methods
   */
  getAvailablePaymentMethods(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/v1/payment-methods`,
      this.httpOptions
    );
  }

  /**
   * Generate unique order ID
   */
  private generateOrderId(): string {
    return `ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Set API key (can be called from component after authentication)
   */
  setApiKey(apiKey: string): void {
    this.apiKey = apiKey;
    this.httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      })
    };
  }
}
