# Environment Configuration

## Development Environment

- **Angular Version**: 17.0.0
- **Node Version**: 16.x or higher
- **npm Version**: 7.x or higher
- **TypeScript Version**: 5.2.2

## API Configuration

### InstaMed API Endpoint

Update the following in `src/app/services/instamed-payment.service.ts`:

```typescript
private apiUrl = 'https://api.instamed.com';
private apiKey = 'YOUR_API_KEY';
```

Replace `YOUR_API_KEY` with your actual InstaMed API key from your account dashboard.

## Development Server

Start development server:
```bash
npm start
```

Default port: http://localhost:4200

## Production Build

Create production build:
```bash
npm run build
```

Output directory: `dist/payment-app`

## Environment Files

Create environment-specific configuration files:

### src/environments/environment.ts (Development)
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://api-staging.instamed.com',
  apiKey: 'development-api-key'
};
```

### src/environments/environment.prod.ts (Production)
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.instamed.com',
  apiKey: 'production-api-key'
};
```

## Security Notes

- Never commit API keys to version control
- Use environment variables for sensitive data
- Always use HTTPS in production
- Implement proper authentication on backend
- Validate and sanitize all user inputs
- Use Content Security Policy headers
