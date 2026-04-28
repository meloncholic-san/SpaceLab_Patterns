//State interface
interface OrderState {
  next(order: Order): void;
  getName(): string;
}
//Context class
class Order {
  constructor(private state: OrderState) {}

  setState(state: OrderState): void {
    this.state = state;
  }

  next(): void {
    this.state.next(this);
  }

  printState(): void {
    console.log("Current state:", this.state.getName());
  }
}
//Concrete states
class CreatedState implements OrderState {
  next(order: Order): void {
    console.log("Payment received");
    order.setState(new PaidState());
  }

  getName(): string {
    return "Created";
  }
}

class PaidState implements OrderState {
  next(order: Order): void {
    console.log("Order shipped");
    order.setState(new ShippedState());
  }

  getName(): string {
    return "Paid";
  }
}

class ShippedState implements OrderState {
  next(order: Order): void {
    console.log("Already delivered");
  }

  getName(): string {
    return "Shipped";
  }
}
//Client code
const order = new Order(new CreatedState());

order.printState();
order.next();

order.printState();
order.next();

order.printState();
order.next();

