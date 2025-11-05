import 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'stripe-pricing-table': {
        'pricing-table-id'?: string;
        'publishable-key'?: string;
        'customer-session-client-secret'?: string;
        'success-url'?: string;
        'cancel-url'?: string;
      };
    }
  }
}
