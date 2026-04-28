//Car class
var Car = /** @class */ (function () {
    function Car(brand, engine, color, hasTurbo, hasSunroof) {
        this.brand = brand;
        this.engine = engine;
        this.color = color;
        this.hasTurbo = hasTurbo;
        this.hasSunroof = hasSunroof;
    }
    return Car;
}());
//Builder class for car
var CarBuilder = /** @class */ (function () {
    function CarBuilder() {
        this.hasTurbo = false;
        this.hasSunroof = false;
    }
    CarBuilder.prototype.setBrand = function (brand) {
        this.brand = brand;
        return this;
    };
    CarBuilder.prototype.setEngine = function (engine) {
        this.engine = engine;
        return this;
    };
    CarBuilder.prototype.setColor = function (color) {
        this.color = color;
        return this;
    };
    CarBuilder.prototype.addTurbo = function () {
        this.hasTurbo = true;
        return this;
    };
    CarBuilder.prototype.addSunroof = function () {
        this.hasSunroof = true;
        return this;
    };
    CarBuilder.prototype.build = function () {
        if (!this.brand || !this.engine) {
            throw new Error("Brand and engine are required");
        }
        return new Car(this.brand, this.engine, this.color, this.hasTurbo, this.hasSunroof);
    };
    return CarBuilder;
}());
//Initializing the builder and creating a car
var bmw = new CarBuilder()
    .setBrand("BMW")
    .setEngine("V8")
    .addTurbo()
    .setColor("black")
    .build();
//Director class to create different types of cars
var CarDirector = /** @class */ (function () {
    function CarDirector() {
    }
    CarDirector.createSportCar = function () {
        return new CarBuilder()
            .setBrand("Ferrari")
            .setEngine("V12")
            .addTurbo()
            .build();
    };
    CarDirector.createFamilyCar = function () {
        return new CarBuilder()
            .setBrand("Toyota")
            .setEngine("Hybrid")
            .addSunroof()
            .build();
    };
    return CarDirector;
}());
console.log(bmw);
console.log(CarDirector.createSportCar());
console.log(CarDirector.createFamilyCar());
