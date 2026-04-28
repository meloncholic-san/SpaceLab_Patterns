//Concrete strategies
var CardPayment = /** @class */ (function () {
    function CardPayment() {
    }
    CardPayment.prototype.pay = function (amount) {
        console.log("Paid ".concat(amount, "$ by Card"));
    };
    return CardPayment;
}());
var PayPalPayment = /** @class */ (function () {
    function PayPalPayment() {
    }
    PayPalPayment.prototype.pay = function (amount) {
        console.log("Paid ".concat(amount, "$ by PayPal"));
    };
    return PayPalPayment;
}());
var CryptoPayment = /** @class */ (function () {
    function CryptoPayment() {
    }
    CryptoPayment.prototype.pay = function (amount) {
        console.log("Paid ".concat(amount, "$ by Crypto"));
    };
    return CryptoPayment;
}());
//Context class
var Checkout = /** @class */ (function () {
    function Checkout(strategy) {
        this.strategy = strategy;
    }
    Checkout.prototype.setStrategy = function (strategy) {
        this.strategy = strategy;
    };
    Checkout.prototype.pay = function (amount) {
        this.strategy.pay(amount);
    };
    return Checkout;
}());
//Client code
var checkout = new Checkout(new CardPayment());
checkout.pay(100);
checkout.setStrategy(new PayPalPayment());
checkout.pay(200);
checkout.setStrategy(new CryptoPayment());
checkout.pay(300);
