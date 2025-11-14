// Payment model interfaces for InstaMed API
// Reference: https://developers.instamed.com/integration/instamed-api/rest-api-reference/

export interface PaymentRequest {
  amount: number;
  details: string;
  currency?: string;
  orderId?: string;
  customerEmail?: string;
  customerName?: string;
  cardNumber?: string;
  cardholderName?: string;
  cardExpDate?: string; // Format: MM/YY
  cardVerificationNumber?: string;
  billingAddress?: string;
  billingCity?: string;
  billingState?: string;
  billingZip?: string;
  // Bank account fields (ACH/eCheck)
  bankName?: string;
  accountHolderName?: string;
  routingNumber?: string;
  accountNumber?: string;
  accountType?: 'checking' | 'savings';
}

export interface PaymentResponse {
  success?: boolean;
  transactionId?: string;
  message?: string;
  paymentToken?: string;
  responseCode?: string;
  responseMessage?: string;
  authorizationNumber?: string;
  transactionStatus?: string; // 'C' for complete, 'P' for pending, 'F' for failed
  lastFourDigits?: string;
  cardBrand?: string; // VISA, MASTERCARD, AMEX, DISCOVER
  [key: string]: any; // Allow additional properties from API response
}

export interface PaymentToken {
  token?: string;
  type?: string;
  expiresAt?: string;
  success?: boolean;
  transactionId?: string;
  responseCode?: string;
  responseMessage?: string;
  lastFourDigits?: string;
  cardBrand?: string;
  [key: string]: any;
}

export interface PaymentMethod {
  cardNumber?: string;
  cardholderName?: string;
  cardExpDate?: string;
  cardVerificationNumber?: string;
  accountNumber?: string;
  routingNumber?: string;
  accountHolderName?: string;
  accountType?: 'checking' | 'savings'; // For eCheck
}

export interface PaymentRefundRequest {
  transactionId: string;
  amount?: number;
  reason?: string;
}

export interface PaymentStatusResponse {
  transactionId: string;
  status: 'completed' | 'pending' | 'failed' | 'voided' | 'refunded';
  amount: number;
  currency: string;
  transactionDate: string;
  responseCode: string;
  responseMessage: string;
}
