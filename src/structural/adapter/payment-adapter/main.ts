import { StripeApi } from './stripe-api.js';
import { StripePaymentAdapter } from './stripe-payment-adapter.js';
import { isMainModule } from '../../../is-main.js';

export function runPaymentAdapterDemo(): void {
  console.log('=== Payment Adapter (Stripe) Pattern Demo ===');
  const stripeApi = new StripeApi();
  const paymentProcessor = new StripePaymentAdapter(stripeApi, 11910);

  paymentProcessor.pay(23100);
}

if (isMainModule(import.meta.url)) {
  runPaymentAdapterDemo();
}
