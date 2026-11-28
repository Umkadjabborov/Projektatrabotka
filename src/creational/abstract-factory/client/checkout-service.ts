import { PaymentFactory } from '../factory/payment-factory.interface.js';

export class CheckoutService {
  constructor(private readonly factory: PaymentFactory) {}

  pay(amount: number): void {
    this.factory.createPaymentProcessor().pay(amount);
  }

  refund(amount: number): void {
    this.factory.createRefundProcessor().refund(amount);
  }
}
