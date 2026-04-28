//Inrface for Coffee
interface Coffee {
  getCost(): number;
  getDescription(): string;
}
//Concrete implementation of Coffee
class SimpleCoffee implements Coffee {
  getCost(): number {
    return 50;
  }

  getDescription(): string {
    return "Coffee";
  }
}
//Abstract Decorator class that implements Coffee and has a reference to a Coffee object
abstract class CoffeeDecorator implements Coffee {
  constructor(protected coffee: Coffee) {}

  abstract getCost(): number;
  abstract getDescription(): string;
}
//Concrete Decorator classes that extend CoffeeDecorator and add their own behavior
class MilkDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.coffee.getCost() + 10;
  }

  getDescription(): string {
    return this.coffee.getDescription() + ", Milk";
  }
}

class SugarDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.coffee.getCost() + 5;
  }

  getDescription(): string {
    return this.coffee.getDescription() + ", Sugar";
  }
}

class CaramelDecorator extends CoffeeDecorator {
  getCost(): number {
    return this.coffee.getCost() + 15;
  }

  getDescription(): string {
    return this.coffee.getDescription() + ", Caramel";
  }
}
//Client code
let coffee: Coffee = new SimpleCoffee();
// Decorating the coffee with Milk, Sugar, and Caramel
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);
coffee = new CaramelDecorator(coffee);
// Output the final description and cost of the decorated coffee
console.log(coffee.getDescription());
console.log(coffee.getCost());