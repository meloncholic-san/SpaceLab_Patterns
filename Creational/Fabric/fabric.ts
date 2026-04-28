//Factory common interface
interface Delivery {
  deliver(): void;
  getCost(distance: number): number;
}

//Concrete products
class RoadDelivery implements Delivery {
  deliver(): void {
    console.log("Deliver by truck");
  }

  getCost(distance: number): number {
    return distance * 2;
  }
}

class AirDelivery implements Delivery {
  deliver(): void {
    console.log("Deliver by plane");
  }

  getCost(distance: number): number {
    return distance * 10;
  }
}

class SeaDelivery implements Delivery {
  deliver(): void {
    console.log("Deliver by ship");
  }

  getCost(distance: number): number {
    return distance * 5;
  }
}

//Factory interface
abstract class DeliveryFactory {
  abstract createDelivery(): Delivery;

  process(distance: number): void {
    const delivery = this.createDelivery();

    console.log("Starting delivery...");
    delivery.deliver();
    console.log(`Cost: ${delivery.getCost(distance)}`);
    console.log("Finished\n");
  }
}

//Concrete factories
class RoadFactory extends DeliveryFactory {
  createDelivery(): Delivery {
    return new RoadDelivery();
  }
}

class AirFactory extends DeliveryFactory {
  createDelivery(): Delivery {
    return new AirDelivery();
  }
}

class SeaFactory extends DeliveryFactory {
  createDelivery(): Delivery {
    return new SeaDelivery();
  }
}

//Initializing factories and processing deliveries
const road = new RoadFactory();
road.process(100);

const air = new AirFactory();
air.process(100);

const sea = new SeaFactory();
sea.process(100);

export {};