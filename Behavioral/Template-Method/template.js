"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
//Abstract class defining the template method
var Beverage = /** @class */ (function () {
    function Beverage() {
    }
    //Template method
    Beverage.prototype.prepare = function () {
        this.boilWater();
        this.brew();
        this.pourInCup();
        this.addExtras();
    };
    //Common steps
    Beverage.prototype.boilWater = function () {
        console.log("Boiling water");
    };
    Beverage.prototype.pourInCup = function () {
        console.log("Pouring into cup");
    };
    return Beverage;
}());
//Concrete class for tea and coffee
var Tea = /** @class */ (function (_super) {
    __extends(Tea, _super);
    function Tea() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Tea.prototype.brew = function () {
        console.log("Steeping tea");
    };
    Tea.prototype.addExtras = function () {
        console.log("Adding lemon");
    };
    return Tea;
}(Beverage));
var Coffee = /** @class */ (function (_super) {
    __extends(Coffee, _super);
    function Coffee() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Coffee.prototype.brew = function () {
        console.log("Brewing coffee");
    };
    Coffee.prototype.addExtras = function () {
        console.log("Adding milk");
    };
    return Coffee;
}(Beverage));
//Client code
var tea = new Tea();
tea.prepare();
console.log("----");
var coffee = new Coffee();
coffee.prepare();
