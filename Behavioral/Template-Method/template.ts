
//Abstract class defining the template method
abstract class Beverage {
    //Template method
  prepare(): void {
    this.boilWater();
    this.brew();
    this.pourInCup();
    this.addExtras();
  }
    //Common steps
  private boilWater(): void {
    console.log("Boiling water");
  }

  private pourInCup(): void {
    console.log("Pouring into cup");
  }

  protected abstract brew(): void;
  protected abstract addExtras(): void;
}

//Concrete class for tea and coffee
class Tea extends Beverage {
  protected brew(): void {
    console.log("Steeping tea");
  }

  protected addExtras(): void {
    console.log("Adding lemon");
  }
}

class Coffee extends Beverage {
  protected brew(): void {
    console.log("Brewing coffee");
  }

  protected addExtras(): void {
    console.log("Adding milk");
  }
}

//Client code

const tea = new Tea();
tea.prepare();

console.log("----");

const coffee = new Coffee();
coffee.prepare();

export {};