import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { InstaMedPaymentService } from './instamed-payment.service';
import { PaymentRequest } from '../models/payment.model';

describe('InstaMedPaymentService', () => {
  let service: InstaMedPaymentService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [InstaMedPaymentService]
    });
    service = TestBed.inject(InstaMedPaymentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should process one-time payment', (done) => {
    const paymentRequest: PaymentRequest = {
      amount: 99.99,
      details: 'Test payment',
      currency: 'USD',
      customerEmail: 'test@example.com',
      customerName: 'Test User'
    };

    service.processOneTimePayment(paymentRequest).subscribe((response) => {
      expect(response.success).toBe(true);
      done();
    });

    const req = httpMock.expectOne((request) => {
      return request.url.includes('/payments');
    });
    expect(req.request.method).toBe('POST');
    req.flush({
      success: true,
      transactionId: 'TXN123456',
      message: 'Payment processed successfully'
    });
  });
});
