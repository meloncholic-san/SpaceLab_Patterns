//Context class
var Order = /** @class */ (function () {
    function Order(state) {
        this.state = state;
    }
    Order.prototype.setState = function (state) {
        this.state = state;
    };
    Order.prototype.next = function () {
        this.state.next(this);
    };
    Order.prototype.printState = function () {
        console.log("Current state:", this.state.getName());
    };
    return Order;
}());
//Concrete states
var CreatedState = /** @class */ (function () {
    function CreatedState() {
    }
    CreatedState.prototype.next = function (order) {
        console.log("Payment received");
        order.setState(new PaidState());
    };
    CreatedState.prototype.getName = function () {
        return "Created";
    };
    return CreatedState;
}());
var PaidState = /** @class */ (function () {
    function PaidState() {
    }
    PaidState.prototype.next = function (order) {
        console.log("Order shipped");
        order.setState(new ShippedState());
    };
    PaidState.prototype.getName = function () {
        return "Paid";
    };
    return PaidState;
}());
var ShippedState = /** @class */ (function () {
    function ShippedState() {
    }
    ShippedState.prototype.next = function (order) {
        console.log("Already delivered");
    };
    ShippedState.prototype.getName = function () {
        return "Shipped";
    };
    return ShippedState;
}());
//Client code
var order = new Order(new CreatedState());
order.printState();
order.next();
order.printState();
order.next();
order.printState();
order.next();
