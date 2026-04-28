//Existing PayPal class with a different method
var OldPayPal = /** @class */ (function () {
    function OldPayPal() {
    }
    OldPayPal.prototype.sendMoney = function (sum) {
        console.log("PayPal sent $".concat(sum));
    };
    return OldPayPal;
}());
//Adapter to make OldPayPal compatible with PaymentSystem
var PayPalAdapter = /** @class */ (function () {
    function PayPalAdapter(paypal) {
        this.paypal = paypal;
    }
    PayPalAdapter.prototype.pay = function (amount) {
        this.paypal.sendMoney(amount);
    };
    return PayPalAdapter;
}());
//Client code
var payment = new PayPalAdapter(new OldPayPal());
payment.pay(100);
