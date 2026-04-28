var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var SimpleCoffee = /** @class */ (function () {
    function SimpleCoffee() {
    }
    SimpleCoffee.prototype.getCost = function () {
        return 50;
    };
    SimpleCoffee.prototype.getDescription = function () {
        return "Coffee";
    };
    return SimpleCoffee;
}());
var CoffeeDecorator = /** @class */ (function () {
    function CoffeeDecorator(coffee) {
        this.coffee = coffee;
    }
    return CoffeeDecorator;
}());
var MilkDecorator = /** @class */ (function (_super) {
    __extends(MilkDecorator, _super);
    function MilkDecorator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    MilkDecorator.prototype.getCost = function () {
        return this.coffee.getCost() + 10;
    };
    MilkDecorator.prototype.getDescription = function () {
        return this.coffee.getDescription() + ", Milk";
    };
    return MilkDecorator;
}(CoffeeDecorator));
var SugarDecorator = /** @class */ (function (_super) {
    __extends(SugarDecorator, _super);
    function SugarDecorator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SugarDecorator.prototype.getCost = function () {
        return this.coffee.getCost() + 5;
    };
    SugarDecorator.prototype.getDescription = function () {
        return this.coffee.getDescription() + ", Sugar";
    };
    return SugarDecorator;
}(CoffeeDecorator));
var CaramelDecorator = /** @class */ (function (_super) {
    __extends(CaramelDecorator, _super);
    function CaramelDecorator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    CaramelDecorator.prototype.getCost = function () {
        return this.coffee.getCost() + 15;
    };
    CaramelDecorator.prototype.getDescription = function () {
        return this.coffee.getDescription() + ", Caramel";
    };
    return CaramelDecorator;
}(CoffeeDecorator));
var coffee = new SimpleCoffee();
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);
coffee = new CaramelDecorator(coffee);
console.log(coffee.getDescription());
console.log(coffee.getCost());
