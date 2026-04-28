//Interface for strategy
interface PaymentStrategy {
  pay(amount: number): void;
}
//Concrete strategies
class CardPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount}$ by Card`);
  }
}

class PayPalPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount}$ by PayPal`);
  }
}

class CryptoPayment implements PaymentStrategy {
  pay(amount: number): void {
    console.log(`Paid ${amount}$ by Crypto`);
  }
}
//Context class
class Checkout {
  constructor(
    private strategy: PaymentStrategy
  ) {}

  setStrategy(strategy: PaymentStrategy): void {
    this.strategy = strategy;
  }

  pay(amount: number): void {
    this.strategy.pay(amount);
  }
}

//Client code
const checkout = new Checkout(
  new CardPayment()
);

checkout.pay(100);

checkout.setStrategy(
  new PayPalPayment()
);

checkout.pay(200);

checkout.setStrategy(
  new CryptoPayment()
);

checkout.pay(300);