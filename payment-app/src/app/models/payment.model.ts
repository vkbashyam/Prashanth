// Payment model interface
export interface PaymentRequest {
  amount: number;
  details: string;
  currency?: string;
  orderId?: string;
  customerEmail?: string;
  customerName?: string;
}

export interface PaymentResponse {
  success: boolean;
  transactionId?: string;
  message: string;
  paymentToken?: string;
}

export interface PaymentToken {
  token: string;
  type: string;
  expiresAt?: string;
}
