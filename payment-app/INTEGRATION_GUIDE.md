# InstaMed Payment Gateway Integration Guide

## Overview

This Angular application provides a complete payment gateway integration with InstaMed, enabling secure payment processing with a user-friendly interface.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Payment Application                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │          Payment Form Component                      │  │
│  │  - Amount Input                                      │  │
│  │  - Details/Description                              │  │
│  │  - Customer Information (Name, Email)              │  │
│  │  - Real-time Validation                             │  │
│  └──────────────────┬───────────────────────────────────┘  │
│                     │                                        │
│                     ▼                                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         InstaMed Payment Service                     │  │
│  │  - Process One-Time Payment                          │  │
│  │  - Tokenize Payment Method                           │  │
│  │  - Get Payment Status                                │  │
│  │  - Handle API Requests/Responses                    │  │
│  └──────────────────┬───────────────────────────────────┘  │
│                     │                                        │
└─────────────────────┼────────────────────────────────────────┘
                      │
                      ▼ HTTPS
         ┌────────────────────────┐
         │   InstaMed API Server   │
         │                        │
         │  - Payment Processing  │
         │  - Payment Tokenization│
         │  - Transaction History │
         │  - Merchant Dashboard  │
         └────────────────────────┘
```

## Setup Instructions

### 1. Prerequisites

```bash
# Check Node.js and npm versions
node --version  # Should be v16+
npm --version   # Should be v7+
```

### 2. Install Dependencies

```bash
# Navigate to project directory
cd payment-app

# Install all dependencies
npm install
```

### 3. Configure API Credentials

Edit `src/app/services/instamed-payment.service.ts`:

```typescript
private apiUrl = 'https://api.instamed.com';  // Update with your endpoint
private apiKey = 'YOUR_API_KEY_HERE';         // Replace with your API key
```

### 4. Run Development Server

```bash
npm start
```

Navigate to `http://localhost:4200` in your browser.

## API Integration Details

### One-Time Payment Endpoint

**Documentation**: https://developers.instamed.com/consumer-payments/consumer-initiated/

**Request Format**:
```json
{
  "amount": 99.99,
  "currency": "USD",
  "description": "Invoice #12345",
  "orderId": "ORDER_1234567890",
  "customerEmail": "customer@example.com",
  "customerName": "John Doe",
  "paymentType": "one_time"
}
```

**Response Format**:
```json
{
  "success": true,
  "transactionId": "TXN_1234567890",
  "message": "Payment processed successfully",
  "paymentToken": "TOKEN_ABC123XYZ"
}
```

### Tokenize Payment Method Endpoint

**Documentation**: https://developers.instamed.com/consumer-payments/tokenize-payment-method/

**Request Format**:
```json
{
  "paymentMethod": {
    "type": "credit_card",
    "cardNumber": "4111111111111111",
    "expiryMonth": "12",
    "expiryYear": "2025",
    "cvv": "123"
  },
  "tokenize": true
}
```

**Response Format**:
```json
{
  "token": "TOKEN_ABC123XYZ",
  "type": "credit_card",
  "expiresAt": "2025-12-31"
}
```

## Component Structure

### Payment Form Component (`payment-form.component.ts`)

**Inputs**:
- Form data from user interface
- Payment details and customer information

**Outputs**:
- Payment success/error feedback
- Transaction ID display
- Form reset after successful payment

**Key Methods**:
- `onPaymentSubmit()`: Initiates payment process
- `resetForm()`: Clears form fields
- `getFormattedAmount()`: Formats amount for display
- `closeSuccessMessage()`: Dismisses success notification

### Payment Service (`instamed-payment.service.ts`)

**Public Methods**:
- `processOneTimePayment(paymentRequest)`: Processes single payment
- `tokenizePaymentMethod(paymentDetails)`: Stores payment method
- `getPaymentStatus(transactionId)`: Retrieves payment status
- `getAvailablePaymentMethods()`: Lists available payment options
- `setApiKey(apiKey)`: Updates API credentials

## Form Validation Rules

| Field | Rules | Error Messages |
|-------|-------|---|
| Amount | Required, > 0 | "Amount is required" / "Amount must be greater than 0" |
| Details | Required, Min 5 chars | "Details are required" / "Details must be at least 5 characters" |
| Customer Name | Required, Min 2 chars | "Name is required" / "Name must be at least 2 characters" |
| Customer Email | Required, Valid email | "Email is required" / "Please enter a valid email" |
| Currency | Required | Defaults to USD |
| Order ID | Optional | Auto-generated if blank |

## Error Handling

The application implements comprehensive error handling:

```typescript
this.paymentService.processOneTimePayment(paymentRequest).subscribe({
  next: (response) => {
    // Handle successful payment
  },
  error: (error) => {
    // Handle payment error
    console.error('Error:', error);
  }
});
```

## Security Considerations

1. **API Key Management**
   - Never commit API keys to version control
   - Use environment variables for sensitive data
   - Rotate API keys regularly

2. **HTTPS/SSL**
   - All API communications use HTTPS
   - Certificate validation enabled
   - TLS 1.2 or higher required

3. **Input Validation**
   - Client-side validation for quick feedback
   - Server-side validation for security
   - XSS prevention through Angular sanitization

4. **Authentication**
   - Bearer token authentication
   - CORS headers properly configured
   - CSRF tokens (if applicable)

## Testing

### Unit Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --code-coverage

# Run tests in headless mode
ng test --watch=false --browsers=ChromeHeadless
```

### Test Coverage

- Payment Service: API integration tests
- Payment Form Component: Validation and submission tests
- Form Controls: Individual field validation tests

## Deployment

### Production Build

```bash
# Create optimized production build
npm run build

# Output directory: dist/payment-app
```

### Deployment Checklist

- [ ] Update API credentials for production
- [ ] Configure correct API endpoint
- [ ] Enable HTTPS on server
- [ ] Test payment processing
- [ ] Set up error monitoring/logging
- [ ] Configure CORS headers
- [ ] Test on different browsers
- [ ] Validate responsive design on mobile

## Troubleshooting

### Issue: API Key Errors

**Solution**: Verify API key is correctly set and has proper permissions from InstaMed dashboard.

### Issue: CORS Errors

**Solution**: Configure CORS on backend or use a proxy:

```typescript
// Development proxy (proxy.conf.json)
{
  "/api": {
    "target": "https://api.instamed.com",
    "changeOrigin": true,
    "pathRewrite": {
      "^/api": ""
    }
  }
}
```

### Issue: Payment Failures

**Debug steps**:
1. Check customer details are correct
2. Verify amount format (e.g., 99.99)
3. Test API endpoint connectivity
4. Review InstaMed error codes and messages
5. Check browser console for errors

## API Documentation Links

- **Main Documentation**: https://developers.instamed.com/
- **One-Time Payment**: https://developers.instamed.com/consumer-payments/consumer-initiated/
- **Tokenize Payment**: https://developers.instamed.com/consumer-payments/tokenize-payment-method/
- **REST API Reference**: https://developers.instamed.com/integration/instamed-api/rest-api-reference/

## Performance Optimization

- Tree shaking enabled in production build
- Lazy loading for route modules
- Change detection optimization
- AOT compilation enabled
- Minification and gzip compression

## Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | Latest | ✅ Supported |
| Firefox | Latest | ✅ Supported |
| Safari | Latest | ✅ Supported |
| Edge | Latest | ✅ Supported |
| IE 11 | - | ❌ Not Supported |

## Support and Maintenance

For issues and support:
- Review InstaMed API documentation
- Check error codes in InstaMed dashboard
- Verify network connectivity
- Check API key permissions
- Contact InstaMed support: https://developers.instamed.com/support

## Version History

### v1.0.0 (Current)
- Initial release
- One-time payment processing
- Payment method tokenization
- Responsive payment form
- Real-time field validation
- Success/error handling
- Mobile responsive design
