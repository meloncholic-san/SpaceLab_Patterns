//New interface for the payment system
interface PaymentSystem {
  pay(amount: number): void;
}
//Existing PayPal class with a different method
class OldPayPal {
  sendMoney(sum: number): void {
    console.log(`PayPal sent $${sum}`);
  }
}
//Adapter to make OldPayPal compatible with PaymentSystem
class PayPalAdapter implements PaymentSystem {
  constructor(private paypal: OldPayPal) {}

  pay(amount: number): void {
    this.paypal.sendMoney(amount);
  }
}
//Client code
const payment: PaymentSystem =
  new PayPalAdapter(new OldPayPal());

payment.pay(100);