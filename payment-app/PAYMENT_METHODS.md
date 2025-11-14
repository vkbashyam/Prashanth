# Payment Methods Implementation

## Overview

The payment application now supports multiple payment methods through InstaMed's REST API:

1. **Credit Card Payment** - POST `/payment/card`
2. **Bank Account Payment (ACH)** - POST `/payment/ach`

Each payment method uses a different endpoint and payload structure.

---

## 1. Credit Card Payment

### Endpoint
```
POST /api/card
```

### Routing
Automatic routing when:
- Card number is provided, OR
- Billing address fields are populated

### Payload Structure
```json
{
  "Outlet": {
    "MerchantID": "InstaMed",
    "StoreID": "1",
    "TerminalID": "1"
  },
  "Amount": 99.99,
  "PaymentMethod": "Card",
  "Card": {
    "EntryMode": "key",
    "CardNumber": "5424180279791732",
    "Expiration": "05/35",
    "CVN": "123",
    "CardHolderName": "John Michael",
    "CardHolderEmail": "john.michael@example.com",
    "IsCardDataEncrypted": false,
    "IsEMVCapableDevice": false
  },
  "BillingAddress": {
    "Street1": "123 Main Street",
    "Street2": "",
    "City": "Philadelphia",
    "State": "PA",
    "Zip": "19103"
  },
  "Patient": {
    "PatientID": "123410",
    "AccountNumber": "ORD_1234567890",
    "FirstName": "John",
    "LastName": "Michael"
  }
}
```

### Response
```json
{
  "ResponseCode": "000",
  "ResponseMessage": "APPROVAL",
  "TransactionStatus": "C",
  "TransactionID": "E8936AED682E4EC38FCBD2BE52CA82F6",
  "AuthorizationNumber": "9A5C83",
  "CardResult": {
    "LastFour": "1732",
    "Brand": "VISA"
  },
  "TransactionDate": "2025-11-14T19:21:33.1493632Z"
}
```

### Test Card Details
- **Card Number:** 5424180279791732
- **Expiration:** 05/35 (MM/YY)
- **CVV:** 123

---

## 2. Bank Account Payment (ACH/eCheck)

### Endpoint
```
POST /api/ach
```

### Routing
Automatic routing when:
- Bank Name is provided, OR
- Routing Number is provided

### Account Types
- **Checking Account** - Standard checking account
- **Savings Account** - Standard savings account

### Payload Structure
```json
{
  "Outlet": {
    "MerchantID": "InstaMed",
    "StoreID": "1",
    "TerminalID": "1"
  },
  "Amount": 99.99,
  "PaymentMethod": "ACH",
  "BankAccount": {
    "BankAccountType": "Checking",
    "BankName": "BANK OF AMERICA",
    "AccountHolderName": "Test",
    "RoutingNumber": "026009593",
    "AccountNumber": "026009593026009593"
  },
  "Patient": {
    "AccountNumber": "ORD_1234567890",
    "FirstName": "John",
    "LastName": "Michael"
  }
}
```

### Response
```json
{
  "ResponseCode": "000",
  "ResponseMessage": "APPROVAL",
  "TransactionStatus": "C",
  "TransactionID": "E8936AED682E4EC38FCBD2BE52CA82F6",
  "AuthorizationNumber": "ACH123456",
  "TransactionDate": "2025-11-14T19:21:33.1493632Z"
}
```

### Test Bank Details
- **Bank Name:** BANK OF AMERICA
- **Routing Number:** 026009593
- **Account Number:** 026009593026009593
- **Account Type:** Checking or Savings

---

## 3. Payment Method Selection in UI

### Form Flow

**Step 1: Enrollment Type**
- Open Enrollment
- Special Enrollment

**Step 2: Payment Type**
- Auto Pay
- One Time Payment

**Step 3: Payment Details**

#### Option A: Credit Card
```
Payment Method: Pay with Credit Card
├── Card Number
├── Expiration (MM/YY)
├── CVV
├── Billing Address
├── City
├── State
└── ZIP
```

#### Option B: Bank Account
```
Payment Method: Withdraw from Bank
├── Account Type (Checking/Savings)
├── Bank Name
├── Account Holder Name
├── Routing Number
└── Account Number
```

**Common Fields (Both Methods):**
- Amount (Required)
- Payment Details (Required)

---

## 4. Service Implementation

### Auto-Routing Logic

```typescript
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
```

### Payment Methods

1. **processCardPayment()** - Credit card transactions
   - Uses `/payment/card` endpoint
   - Includes PatientID: `123410`
   - Requires card and billing address details

2. **processACHPayment()** - Bank account transactions
   - Uses `/payment/ach` endpoint
   - Requires bank account details
   - Supports Checking and Savings accounts

---

## 5. Response Codes

### Success
- **ResponseCode:** `000`
- **ResponseMessage:** `APPROVAL`
- **TransactionStatus:** `C` (Complete)

### Handling Responses

```typescript
if (response.ResponseCode === '000' && response.TransactionStatus === 'C') {
  // Payment successful
  this.paymentSuccess = true;
  this.transactionId = response.TransactionID;
  this.authorizationNumber = response.AuthorizationNumber;
} else {
  // Payment failed
  this.paymentError = response.ResponseMessage;
}
```

---

## 6. Important Parameters

### PatientID for Card Payments
- **Default PatientID:** `123410`
- Used in Card payment endpoint
- Identifies patient in healthcare system
- Can be customized in `Patient` object

### Amount Format
- **Currency:** USD by default
- **Format:** Decimal (e.g., 99.99)
- **No cents conversion needed** - API accepts dollars directly

### Outlet/Merchant Information
```json
{
  "MerchantID": "InstaMed",
  "StoreID": "1",
  "TerminalID": "1"
}
```

---

## 7. Error Handling

### Common Error Scenarios

**Invalid Card**
- ResponseCode: `001`
- ResponseMessage: "DECLINED"

**Invalid Bank Account**
- ResponseCode: `002`
- ResponseMessage: "INVALID ACCOUNT"

**Insufficient Funds**
- ResponseCode: `003`
- ResponseMessage: "DECLINED - INSUFFICIENT FUNDS"

### Retry Logic
- Implement exponential backoff
- Retry up to 3 times
- Log all transaction attempts

---

## 8. Security Considerations

- ✅ HTTPS/TLS encryption for all API calls
- ✅ Bearer token authentication with Api-Key and Api-Secret headers
- ✅ Input validation on all fields
- ✅ PCI compliance for payment data
- ✅ No storing of sensitive payment data in local storage

---

## 9. API Documentation References

- **InstaMed Consumer Payments:** https://developers.instamed.com/consumer-payments/
- **REST API Reference:** https://developers.instamed.com/integration/instamed-api/rest-api-reference/
- **ACH Payments:** https://developers.instamed.com/consumer-payments/consumer-initiated/
- **Card Payments:** https://developers.instamed.com/consumer-payments/consumer-initiated/

---

## 10. Testing Checklist

- [ ] Card payment with valid test card
- [ ] Card payment with invalid card
- [ ] Bank account payment with valid routing/account
- [ ] Bank account payment with invalid account
- [ ] Switching between payment methods
- [ ] Error message display on failure
- [ ] Success message with transaction ID
- [ ] Authorization number display
- [ ] Different amounts (99.99, 123.45, etc.)
- [ ] Different currencies if supported

---

## 11. Configuration

### Development
- Uses local proxy: `/api/*` routes to `https://connect.instamed.com/rest/`
- Proxy configuration in `proxy.conf.json`
- Enables CORS for local development

### Production
- Direct API calls to: `https://connect.instamed.com/rest/`
- Set environment to production in service
- Use live API credentials

### Environment Setup
```typescript
// Development
setEnvironment('development');

// Production
setEnvironment('production');

// Custom endpoint
setApiEndpoint('https://custom.instamed.com/rest/');
```

---

**Last Updated:** November 14, 2025
**API Version:** InstaMed REST v1.0
**Implementation Status:** ✅ Complete
