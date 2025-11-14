# InstaMed Payment Gateway - Angular Application

A production-ready Angular 17 application for processing payments through the InstaMed payment gateway with support for credit card and bank account (ACH) payments.

## Features

✅ **Multi-Step Payment Form** - 3-step wizard interface for guided payments
✅ **Dual Payment Methods** - Credit card and bank account (checking/savings)
✅ **Real-time Form Validation** - Dynamic validation based on payment method
✅ **Smart Auto-Routing** - Automatically routes to correct InstaMed API endpoint
✅ **Responsive Design** - Mobile-friendly on all devices
✅ **Secure Processing** - HTTPS/TLS encryption with API key authentication
✅ **Clear Error Handling** - User-friendly error messages
✅ **Success Confirmation** - Transaction ID and authorization number display

## Payment Methods Supported

### 1. Credit Card Payment
- **Endpoint:** `/payment/sale`
- **Fields:** Card number, expiration, CVV, billing address
- **Test Card:** 5424180279791732 (Exp: 05/35, CVV: 123)

### 2. Bank Account Payment (ACH)
- **Endpoint:** `/payment/ach`
- **Account Types:** Checking or Savings
- **Test Bank:** BANK OF AMERICA (Routing: 026009593, Account: 026009593026009593)

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure API Credentials
Edit `src/app/services/instamed-payment.service.ts`:
```typescript
private apiKey = 'YOUR_API_KEY';
private apiSecret = 'YOUR_API_SECRET';
```

### 3. Start Development Server
```bash
npm start
```

Navigate to `http://localhost:4200/`

### 4. Build for Production
```bash
npm run build
```

## Project Structure

```
src/app/
├── components/
│   └── payment-form.component.ts     # Main payment form component
├── services/
│   └── instamed-payment.service.ts   # InstaMed API integration
├── models/
│   └── payment.model.ts              # TypeScript interfaces
├── app.component.ts                  # Root component
└── app.module.ts                     # Angular module
```

## Payment Flow

```
Step 1: Enrollment Type Selection
   ↓
Step 2: Payment Type Selection (Auto Pay / One Time)
   ↓
Step 3: Payment Details
   ├── Choose: Credit Card or Bank Account
   ├── Enter relevant details
   └── Click Submit
   ↓
Auto-Route to Correct API Endpoint
   ├── Card → POST /payment/sale
   └── ACH → POST /payment/ach
   ↓
Process Payment & Display Result
   ├── Success: Show Transaction ID & Authorization #
   └── Error: Show error message
```

## API Integration

### Card Payment Example
```json
POST /api/sale
{
  "Outlet": {"MerchantID": "InstaMed", "StoreID": "1", "TerminalID": "1"},
  "Amount": 100,
  "PaymentMethod": "Card",
  "Card": {
    "EntryMode": "key",
    "CardNumber": "5424180279791732",
    "Expiration": "05/35",
    "CVN": "123",
    "CardHolderName": "John Michael",
    "CardHolderEmail": "john.michael@example.com"
  },
  "BillingAddress": {...},
  "Patient": {"AccountNumber": "PID123456", "FirstName": "John", "LastName": "Michael"}
}
```

### Bank Account Payment Example
```json
POST /api/ach
{
  "Outlet": {"MerchantID": "InstaMed", "StoreID": "1", "TerminalID": "1"},
  "Amount": 100,
  "PaymentMethod": "ACH",
  "BankAccount": {
    "BankAccountType": "Checking",
    "BankName": "BANK OF AMERICA",
    "AccountHolderName": "Test",
    "RoutingNumber": "026009593",
    "AccountNumber": "026009593026009593"
  },
  "Patient": {"AccountNumber": "PID123456", "FirstName": "John", "LastName": "Michael"}
}
```

## Response Handling

### Success Response
```json
{
  "ResponseCode": "000",
  "ResponseMessage": "APPROVAL",
  "TransactionStatus": "C",
  "TransactionID": "E8936AED682E4EC38FCBD2BE52CA82F6",
  "AuthorizationNumber": "9A5C83"
}
```

### Error Response
```json
{
  "ResponseCode": "001",
  "ResponseMessage": "DECLINED",
  "TransactionStatus": "F"
}
```

## Development

### Running Tests
```bash
npm test
```

### Code Coverage
```bash
npm test -- --code-coverage
```

### Build for Production
```bash
npm run build
```

## Configuration

### Proxy Configuration (Development)
File: `proxy.conf.json`
- Routes `/api/*` to `https://connect.instamed.com/rest/`
- Enables CORS for local development

### Environment Variables
Create `.env` file:
```
INSTAMED_API_KEY=your_api_key
INSTAMED_API_SECRET=your_api_secret
API_ENV=development
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Security

- ✅ HTTPS/TLS encryption
- ✅ Bearer token authentication
- ✅ Input validation and sanitization
- ✅ XSS prevention
- ✅ CSRF protection
- ✅ No sensitive data in local storage

## Documentation

- **PAYMENT_METHODS.md** - Complete payment method documentation
- **README.md** - This file

## Dependencies

- Angular 17
- TypeScript 5.2
- RxJS
- Angular Forms
- Angular HTTP

## License

Proprietary - InstaMed Payment Gateway Integration

## Support

For issues or questions:
1. Check PAYMENT_METHODS.md for detailed API information
2. Review InstaMed documentation: https://developers.instamed.com/
3. Check browser console for error messages

---

**Status:** ✅ Production Ready
**Last Updated:** November 14, 2025
**Angular Version:** 17.0.0
**TypeScript Version:** 5.2.2

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

## Configuration

Before running the application, you need to configure your InstaMed API credentials:

1. **Get API Key**: Sign up for an InstaMed account and get your API key from the dashboard
2. **Update Service**: Edit `src/app/services/instamed-payment.service.ts` and replace:
   ```typescript
   private apiKey = 'YOUR_API_KEY'; // Replace with your actual API key
   private apiUrl = 'https://api.instamed.com'; // Verify correct API endpoint
   ```

## Development

Run the development server:

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Build the project for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory. Use the production build for hosting.

## API Integration

### One-Time Payment

Process a one-time payment with customer details:

```typescript
const paymentRequest = {
  amount: 99.99,
  details: 'Invoice #12345 - Monthly Subscription',
  currency: 'USD',
  customerEmail: 'customer@example.com',
  customerName: 'John Doe'
};

this.paymentService.processOneTimePayment(paymentRequest).subscribe(
  (response) => {
    console.log('Payment successful:', response);
  },
  (error) => {
    console.error('Payment failed:', error);
  }
);
```

### Tokenize Payment Method

Store payment method for future transactions:

```typescript
this.paymentService.tokenizePaymentMethod(paymentDetails).subscribe(
  (token) => {
    console.log('Payment method tokenized:', token);
  },
  (error) => {
    console.error('Tokenization failed:', error);
  }
);
```

## InstaMed Documentation

For more information on InstaMed API integration:

- **One-Time Payment**: https://developers.instamed.com/consumer-payments/consumer-initiated/
- **Tokenize Payment Method**: https://developers.instamed.com/consumer-payments/tokenize-payment-method/
- **REST API Reference**: https://developers.instamed.com/integration/instamed-api/rest-api-reference/

## Payment Form Features

### Input Fields

1. **Amount**: Monetary amount to be charged (USD, EUR, GBP, CAD, AUD supported)
2. **Details**: Description of the payment/transaction
3. **Customer Name**: Full name of the paying customer
4. **Customer Email**: Email address for payment confirmation
5. **Order ID**: Optional unique identifier (auto-generated if not provided)

### Validation

- Amount: Required, must be greater than 0
- Details: Required, minimum 5 characters
- Customer Name: Required, minimum 2 characters
- Customer Email: Required, must be valid email format

### Response Handling

- **Success**: Displays transaction ID and confirmation message
- **Error**: Shows error message with details
- **Loading**: Visual spinner during processing

## Security

- All communications with InstaMed API use HTTPS
- Bearer token authentication
- Input validation and sanitization
- CSRF protection
- XSS prevention

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Testing

Run unit tests:

```bash
npm test
```

Run tests with coverage:

```bash
npm run test -- --code-coverage
```

## Performance

- Lazy loading support
- Tree shaking enabled
- Production build optimization
- Angular change detection optimization

## Troubleshooting

### API Key Errors
Ensure your API key is correctly set in the payment service and has appropriate permissions.

### CORS Issues
Configure CORS on your backend or use a proxy for development.

### Payment Failures
- Verify customer details are correct
- Check amount is in valid format (e.g., 99.99)
- Ensure API endpoint is reachable
- Review InstaMed documentation for error codes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT

## Support

For issues and support:
- Email: support@example.com
- Documentation: https://developers.instamed.com/
- GitHub Issues: [Create an issue on the repository]

## Changelog

### Version 1.0.0
- Initial release
- One-time payment processing
- Payment method tokenization
- Responsive payment form
- Real-time validation
- Success/error handling
