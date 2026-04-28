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
// Chain of Responsibility pattern implementation in TypeScript
var SupportHandler = /** @class */ (function () {
    function SupportHandler() {
    }
    SupportHandler.prototype.setNext = function (handler) {
        this.next = handler;
        return handler;
    };
    SupportHandler.prototype.handle = function (request) {
        if (this.next) {
            this.next.handle(request);
        }
        else {
            console.log("No one handled request");
        }
    };
    return SupportHandler;
}());
// Concrete handlers
var Operator = /** @class */ (function (_super) {
    __extends(Operator, _super);
    function Operator() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Operator.prototype.handle = function (request) {
        if (request === "password") {
            console.log("Operator reset password");
        }
        else {
            _super.prototype.handle.call(this, request);
        }
    };
    return Operator;
}(SupportHandler));
var Manager = /** @class */ (function (_super) {
    __extends(Manager, _super);
    function Manager() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Manager.prototype.handle = function (request) {
        if (request === "refund") {
            console.log("Manager approved refund");
        }
        else {
            _super.prototype.handle.call(this, request);
        }
    };
    return Manager;
}(SupportHandler));
var Director = /** @class */ (function (_super) {
    __extends(Director, _super);
    function Director() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Director.prototype.handle = function (request) {
        if (request === "lawsuit") {
            console.log("Director handles legal issue");
        }
        else {
            _super.prototype.handle.call(this, request);
        }
    };
    return Director;
}(SupportHandler));
// Client code
var operator = new Operator();
var manager = new Manager();
var director = new Director();
// Set up the chain of responsibility
operator.setNext(manager).setNext(director);
// Test the chain with different requests
operator.handle("password");
operator.handle("refund");
operator.handle("lawsuit");
operator.handle("unknown");
