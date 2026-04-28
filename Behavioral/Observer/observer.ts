//Observer interface
interface Observer {
  update(news: string): void;
}
//Subject class
class NewsChannel {
  private observers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: Observer): void {
    this.observers =
      this.observers.filter(o => o !== observer);
  }

  notify(news: string): void {
    for (const observer of this.observers) {
      observer.update(news);
    }
  }
}
//Concrete observer
class User implements Observer {
  constructor(private name: string) {}

  update(news: string): void {
    console.log(`${this.name} got news: ${news}`);
  }
}
//Client code
const channel = new NewsChannel();

const denis = new User("Denis");
const alex = new User("Alex");

channel.subscribe(denis);
channel.subscribe(alex);

channel.notify("New video uploaded!");

export {};