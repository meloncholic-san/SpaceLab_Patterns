//Product interfaces
interface Delivery {
  deliver(): void;
  getCost(distance: number): number;
}

interface Transport {
  move(): void;
}

interface Tracking {
  track(): void;
}

//Product implementations
class RoadDelivery implements Delivery {
  deliver(): void {
    console.log("Delivering by truck");
  }

  getCost(distance: number): number {
    return distance * 2;
  }
}

class Truck implements Transport {
  move(): void {
    console.log("Truck is moving on road");
  }
}

class RoadTracking implements Tracking {
  track(): void {
    console.log("Road GPS tracking enabled");
  }
}


class AirDelivery implements Delivery {
  deliver(): void {
    console.log("Delivering by plane");
  }

  getCost(distance: number): number {
    return distance * 10;
  }
}

class Plane implements Transport {
  move(): void {
    console.log("Plane is flying");
  }
}

class AirTracking implements Tracking {
  track(): void {
    console.log("Air radar tracking enabled");
  }
}

class SeaDelivery implements Delivery {
  deliver(): void {
    console.log("Delivering by ship");
  }

  getCost(distance: number): number {
    return distance * 5;
  }
}

class Ship implements Transport {
  move(): void {
    console.log("Ship is sailing");
  }
}

class SeaTracking implements Tracking {
  track(): void {
    console.log("Sea satellite tracking enabled");
  }
}

//Abstract Factory interface
interface LogisticsFactory {
  createDelivery(): Delivery;
  createTransport(): Transport;
  createTracking(): Tracking;
}

//Concrete factories
class RoadFactory implements LogisticsFactory {
  createDelivery(): Delivery {
    return new RoadDelivery();
  }

  createTransport(): Transport {
    return new Truck();
  }

  createTracking(): Tracking {
    return new RoadTracking();
  }
}

class AirFactory implements LogisticsFactory {
  createDelivery(): Delivery {
    return new AirDelivery();
  }

  createTransport(): Transport {
    return new Plane();
  }

  createTracking(): Tracking {
    return new AirTracking();
  }
}

class SeaFactory implements LogisticsFactory {
  createDelivery(): Delivery {
    return new SeaDelivery();
  }

  createTransport(): Transport {
    return new Ship();
  }

  createTracking(): Tracking {
    return new SeaTracking();
  }
}

// Client code
class LogisticsApp {
  constructor(private factory: LogisticsFactory) {}

  process(distance: number): void {
    const delivery = this.factory.createDelivery();
    const transport = this.factory.createTransport();
    const tracking = this.factory.createTracking();

    console.log("=== START DELIVERY ===");

    transport.move();
    delivery.deliver();
    tracking.track();

    console.log(`Cost: ${delivery.getCost(distance)}`);
    console.log("=== FINISHED ===\n");
  }
}

// Testing the abstract factory
const roadApp = new LogisticsApp(new RoadFactory());
roadApp.process(100);

const airApp = new LogisticsApp(new AirFactory());
airApp.process(100);

const seaApp = new LogisticsApp(new SeaFactory());
seaApp.process(100);

export {};