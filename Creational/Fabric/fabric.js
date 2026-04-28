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
//Concrete products
var RoadDelivery = /** @class */ (function () {
    function RoadDelivery() {
    }
    RoadDelivery.prototype.deliver = function () {
        console.log("Deliver by truck");
    };
    RoadDelivery.prototype.getCost = function (distance) {
        return distance * 2;
    };
    return RoadDelivery;
}());
var AirDelivery = /** @class */ (function () {
    function AirDelivery() {
    }
    AirDelivery.prototype.deliver = function () {
        console.log("Deliver by plane");
    };
    AirDelivery.prototype.getCost = function (distance) {
        return distance * 10;
    };
    return AirDelivery;
}());
var SeaDelivery = /** @class */ (function () {
    function SeaDelivery() {
    }
    SeaDelivery.prototype.deliver = function () {
        console.log("Deliver by ship");
    };
    SeaDelivery.prototype.getCost = function (distance) {
        return distance * 5;
    };
    return SeaDelivery;
}());
//Factory interface
var DeliveryFactory = /** @class */ (function () {
    function DeliveryFactory() {
    }
    DeliveryFactory.prototype.process = function (distance) {
        var delivery = this.createDelivery();
        console.log("Starting delivery...");
        delivery.deliver();
        console.log("Cost: ".concat(delivery.getCost(distance)));
        console.log("Finished\n");
    };
    return DeliveryFactory;
}());
//Concrete factories
var RoadFactory = /** @class */ (function (_super) {
    __extends(RoadFactory, _super);
    function RoadFactory() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    RoadFactory.prototype.createDelivery = function () {
        return new RoadDelivery();
    };
    return RoadFactory;
}(DeliveryFactory));
var AirFactory = /** @class */ (function (_super) {
    __extends(AirFactory, _super);
    function AirFactory() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    AirFactory.prototype.createDelivery = function () {
        return new AirDelivery();
    };
    return AirFactory;
}(DeliveryFactory));
var SeaFactory = /** @class */ (function (_super) {
    __extends(SeaFactory, _super);
    function SeaFactory() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SeaFactory.prototype.createDelivery = function () {
        return new SeaDelivery();
    };
    return SeaFactory;
}(DeliveryFactory));
//Initializing factories and processing deliveries
var road = new RoadFactory();
road.process(100);
var air = new AirFactory();
air.process(100);
var sea = new SeaFactory();
sea.process(100);
