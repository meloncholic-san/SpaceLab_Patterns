"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Product implementations
var RoadDelivery = /** @class */ (function () {
    function RoadDelivery() {
    }
    RoadDelivery.prototype.deliver = function () {
        console.log("Delivering by truck");
    };
    RoadDelivery.prototype.getCost = function (distance) {
        return distance * 2;
    };
    return RoadDelivery;
}());
var Truck = /** @class */ (function () {
    function Truck() {
    }
    Truck.prototype.move = function () {
        console.log("Truck is moving on road");
    };
    return Truck;
}());
var RoadTracking = /** @class */ (function () {
    function RoadTracking() {
    }
    RoadTracking.prototype.track = function () {
        console.log("Road GPS tracking enabled");
    };
    return RoadTracking;
}());
var AirDelivery = /** @class */ (function () {
    function AirDelivery() {
    }
    AirDelivery.prototype.deliver = function () {
        console.log("Delivering by plane");
    };
    AirDelivery.prototype.getCost = function (distance) {
        return distance * 10;
    };
    return AirDelivery;
}());
var Plane = /** @class */ (function () {
    function Plane() {
    }
    Plane.prototype.move = function () {
        console.log("Plane is flying");
    };
    return Plane;
}());
var AirTracking = /** @class */ (function () {
    function AirTracking() {
    }
    AirTracking.prototype.track = function () {
        console.log("Air radar tracking enabled");
    };
    return AirTracking;
}());
var SeaDelivery = /** @class */ (function () {
    function SeaDelivery() {
    }
    SeaDelivery.prototype.deliver = function () {
        console.log("Delivering by ship");
    };
    SeaDelivery.prototype.getCost = function (distance) {
        return distance * 5;
    };
    return SeaDelivery;
}());
var Ship = /** @class */ (function () {
    function Ship() {
    }
    Ship.prototype.move = function () {
        console.log("Ship is sailing");
    };
    return Ship;
}());
var SeaTracking = /** @class */ (function () {
    function SeaTracking() {
    }
    SeaTracking.prototype.track = function () {
        console.log("Sea satellite tracking enabled");
    };
    return SeaTracking;
}());
//Concrete factories
var RoadFactory = /** @class */ (function () {
    function RoadFactory() {
    }
    RoadFactory.prototype.createDelivery = function () {
        return new RoadDelivery();
    };
    RoadFactory.prototype.createTransport = function () {
        return new Truck();
    };
    RoadFactory.prototype.createTracking = function () {
        return new RoadTracking();
    };
    return RoadFactory;
}());
var AirFactory = /** @class */ (function () {
    function AirFactory() {
    }
    AirFactory.prototype.createDelivery = function () {
        return new AirDelivery();
    };
    AirFactory.prototype.createTransport = function () {
        return new Plane();
    };
    AirFactory.prototype.createTracking = function () {
        return new AirTracking();
    };
    return AirFactory;
}());
var SeaFactory = /** @class */ (function () {
    function SeaFactory() {
    }
    SeaFactory.prototype.createDelivery = function () {
        return new SeaDelivery();
    };
    SeaFactory.prototype.createTransport = function () {
        return new Ship();
    };
    SeaFactory.prototype.createTracking = function () {
        return new SeaTracking();
    };
    return SeaFactory;
}());
// Client code
var LogisticsApp = /** @class */ (function () {
    function LogisticsApp(factory) {
        this.factory = factory;
    }
    LogisticsApp.prototype.process = function (distance) {
        var delivery = this.factory.createDelivery();
        var transport = this.factory.createTransport();
        var tracking = this.factory.createTracking();
        console.log("=== START DELIVERY ===");
        transport.move();
        delivery.deliver();
        tracking.track();
        console.log("\uD83D\uDCB0 Cost: ".concat(delivery.getCost(distance)));
        console.log("=== FINISHED ===\n");
    };
    return LogisticsApp;
}());
// Testing the abstract factory
var roadApp = new LogisticsApp(new RoadFactory());
roadApp.process(100);
var airApp = new LogisticsApp(new AirFactory());
airApp.process(100);
var seaApp = new LogisticsApp(new SeaFactory());
seaApp.process(100);
