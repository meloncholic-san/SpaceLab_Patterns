//Interface for the color
interface Color {
  applyColor(): string;
}
//Concrete color implementations
class Red implements Color {
  applyColor(): string {
    return "Red";
  }
}

class Blue implements Color {
  applyColor(): string {
    return "Blue";
  }
}
//Abstraction for shapes that uses the Color interface
abstract class Shape {
  constructor(protected color: Color) {}

  abstract draw(): void;
}
//Refined abstractions for specific shapes
class Circle extends Shape {
  draw(): void {
    console.log(`Drawing Circle in ${this.color.applyColor()}`);
  }
}

class Square extends Shape {
  draw(): void {
    console.log(`Drawing Square in ${this.color.applyColor()}`);
  }
}
//Client code
const redCircle = new Circle(new Red());
redCircle.draw();

const blueSquare = new Square(new Blue());
blueSquare.draw();