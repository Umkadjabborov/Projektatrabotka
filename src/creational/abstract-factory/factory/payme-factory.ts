import { PaymentProcessor } from '../product/payment-processor.interface.js';
import { RefundProcessor } from '../product/refund-processor.interface.js';
import { PaymentFactory } from './payment-factory.interface.js';

export class PaymeFactory implements PaymentFactory {
  createPaymentProcessor(): PaymentProcessor {
    return {
      pay: (amount: number) => console.log(`[PAYME] ${amount} so'm to'landi`),
    };
  }

  createRefundProcessor(): RefundProcessor {
    return {
      refund: (amount: number) => console.log(`[PAYME] ${amount} so'm qaytarildi`),
    };
  }
}
