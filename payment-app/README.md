# Angular InstaMed Payment Gateway Application

A modern Angular application that integrates with the InstaMed payment gateway to securely process payments with a user-friendly payment form.

## Features

- **Secure Payment Form**: Responsive payment form with real-time validation
- **InstaMed Integration**: One-time payment processing and payment method tokenization
- **Amount & Details Input**: Users can specify payment amount and transaction details
- **Customer Information**: Capture customer name and email
- **Real-time Validation**: Form validation with error messages
- **Loading States**: Visual feedback during payment processing
- **Success/Error Handling**: Clear feedback on payment outcomes
- **Mobile Responsive**: Works seamlessly on all device sizes
- **Security**: SSL/TLS encryption and secure payment handling

## Project Structure

```
payment-app/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── payment-form.component.ts
│   │   │   ├── payment-form.component.html
│   │   │   └── payment-form.component.scss
│   │   ├── services/
│   │   │   └── instamed-payment.service.ts
│   │   ├── models/
│   │   │   └── payment.model.ts
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.module.ts
│   │   └── app.component.scss
│   ├── assets/
│   ├── index.html
│   ├── main.ts
│   ├── polyfills.ts
│   └── styles.scss
├── angular.json
├── tsconfig.json
├── package.json
└── README.md
```

## Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)
- Angular CLI (optional, but recommended)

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
