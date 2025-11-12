# Quick Start Guide

## Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd payment-app
npm install
```

### Step 2: Add Your API Key
Edit `src/app/services/instamed-payment.service.ts`:
```typescript
private apiKey = 'your-actual-api-key-here';
private apiUrl = 'https://api.instamed.com';
```

### Step 3: Start Development Server
```bash
npm start
```

### Step 4: Open in Browser
Navigate to `http://localhost:4200`

## Basic Usage

### Payment Form Fields
1. **Amount** - Enter the payment amount (e.g., 99.99)
2. **Details** - Describe what the payment is for
3. **Customer Name** - Enter the customer's full name
4. **Customer Email** - Enter the customer's email address
5. **Currency** - Select USD, EUR, GBP, CAD, or AUD

### Processing a Payment

1. Fill in all required fields
2. Review the amount summary
3. Click "Pay [Amount]" button
4. Wait for processing (status shows with spinner)
5. View success message with transaction ID or error message

## Environment Setup

### Development
```bash
npm start
```
Server runs on `http://localhost:4200` with hot reload

### Production Build
```bash
npm run build
```
Optimized build in `dist/payment-app` directory

### Testing
```bash
npm test
```
Runs unit tests with code coverage

## Common Tasks

### Add New Payment Form Field
Edit `src/app/components/payment-form.component.ts`:
```typescript
// Add to formBuilder.group()
fieldName: ['default-value', [Validators.required]],

// Add to template for display
<input formControlName="fieldName" />
```

### Customize Form Styling
Edit `src/app/components/payment-form.component.scss`:
```scss
.payment-card {
  // Modify styles here
}
```

### Modify Payment Service
Edit `src/app/services/instamed-payment.service.ts`:
```typescript
// Update API endpoint
private apiUrl = 'your-endpoint';

// Add new methods as needed
```

## Deployment Steps

1. **Build Project**
   ```bash
   npm run build
   ```

2. **Serve Production Build**
   ```bash
   ng serve --prod
   ```

3. **Deploy to Server**
   - Copy `dist/payment-app` contents to web server
   - Configure web server for Angular routing
   - Update API credentials for production

4. **Test Payment Flow**
   - Verify form displays correctly
   - Test with test payment credentials
   - Confirm success/error messages

## Troubleshooting

### Blank Page After npm start
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors
- Restart development server

### API Key Not Working
- Verify key is copied correctly
- Check key has required permissions
- Confirm API endpoint is correct

### Form Not Responding
- Check browser console for errors
- Verify Angular modules are imported
- Test form validation in browser DevTools

## Next Steps

1. **Read Full Documentation**
   - See `README.md` for comprehensive guide
   - See `INTEGRATION_GUIDE.md` for API details

2. **Configure Production Environment**
   - Update API credentials
   - Set up error logging
   - Configure CORS

3. **Test Thoroughly**
   - Test all form fields
   - Test error scenarios
   - Test on different browsers

4. **Deploy**
   - Build for production
   - Deploy to hosting
   - Monitor for errors

## Useful Links

- Angular Documentation: https://angular.io/docs
- InstaMed API Docs: https://developers.instamed.com/
- TypeScript Guide: https://www.typescriptlang.org/docs/

## Support

For questions or issues:
1. Check `README.md` for general info
2. See `INTEGRATION_GUIDE.md` for API integration
3. Review InstaMed documentation
4. Check browser console for error messages
