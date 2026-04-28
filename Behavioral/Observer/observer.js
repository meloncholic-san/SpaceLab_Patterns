"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Subject class
var NewsChannel = /** @class */ (function () {
    function NewsChannel() {
        this.observers = [];
    }
    NewsChannel.prototype.subscribe = function (observer) {
        this.observers.push(observer);
    };
    NewsChannel.prototype.unsubscribe = function (observer) {
        this.observers =
            this.observers.filter(function (o) { return o !== observer; });
    };
    NewsChannel.prototype.notify = function (news) {
        for (var _i = 0, _a = this.observers; _i < _a.length; _i++) {
            var observer = _a[_i];
            observer.update(news);
        }
    };
    return NewsChannel;
}());
//Concrete observer
var User = /** @class */ (function () {
    function User(name) {
        this.name = name;
    }
    User.prototype.update = function (news) {
        console.log("".concat(this.name, " got news: ").concat(news));
    };
    return User;
}());
//Client code
var channel = new NewsChannel();
var denis = new User("Denis");
var alex = new User("Alex");
channel.subscribe(denis);
channel.subscribe(alex);
channel.notify("New video uploaded!");
