// Chain of Responsibility pattern implementation in TypeScript
abstract class SupportHandler {
  protected next?: SupportHandler;

  setNext(handler: SupportHandler): SupportHandler {
    this.next = handler;
    return handler;
  }

  handle(request: string): void {
    if (this.next) {
      this.next.handle(request);
    } else {
      console.log("No one handled request");
    }
  }
}
// Concrete handlers
class Operator extends SupportHandler {
  handle(request: string): void {
    if (request === "password") {
      console.log("Operator reset password");
    } else {
      super.handle(request);
    }
  }
}

class Manager extends SupportHandler {
  handle(request: string): void {
    if (request === "refund") {
      console.log("Manager approved refund");
    } else {
      super.handle(request);
    }
  }
}

class Director extends SupportHandler {
  handle(request: string): void {
    if (request === "lawsuit") {
      console.log("Director handles legal issue");
    } else {
      super.handle(request);
    }
  }
}
// Client code
const operator = new Operator();
const manager = new Manager();
const director = new Director();
// Set up the chain of responsibility
operator.setNext(manager).setNext(director);
// Test the chain with different requests
operator.handle("password");
operator.handle("refund");
operator.handle("lawsuit");
operator.handle("unknown");

