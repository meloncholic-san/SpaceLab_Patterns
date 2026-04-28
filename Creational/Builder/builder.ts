//Car class
class Car {
  constructor(
    public brand: string,
    public engine: string,
    public color?: string,
    public hasTurbo?: boolean,
    public hasSunroof?: boolean
  ) {}
}
//Builder class for car
class CarBuilder {
  private brand!: string;
  private engine!: string;
  private color?: string;
  private hasTurbo: boolean = false;
  private hasSunroof: boolean = false;

  setBrand(brand: string) {
    this.brand = brand;
    return this;
  }

  setEngine(engine: string) {
    this.engine = engine;
    return this;
  }

  setColor(color: string) {
    this.color = color;
    return this;
  }

  addTurbo() {
    this.hasTurbo = true;
    return this;
  }

  addSunroof() {
    this.hasSunroof = true;
    return this;
  }

  build() {
    if (!this.brand || !this.engine) {
      throw new Error("Brand and engine are required");
    }

    return new Car(
      this.brand,
      this.engine,
      this.color,
      this.hasTurbo,
      this.hasSunroof
    );
  }
}

//Initializing the builder and creating a car
const bmw = new CarBuilder()
  .setBrand("BMW")
  .setEngine("V8")
  .addTurbo()
  .setColor("black")
  .build();


//Director class to create different types of cars
class CarDirector {
  static createSportCar() {
    return new CarBuilder()
      .setBrand("Ferrari")
      .setEngine("V12")
      .addTurbo()
      .build();
  }

  static createFamilyCar() {
    return new CarBuilder()
      .setBrand("Toyota")
      .setEngine("Hybrid")
      .addSunroof()
      .build();
  }
}

console.log(bmw);
console.log(CarDirector.createSportCar());
console.log(CarDirector.createFamilyCar());

export {};