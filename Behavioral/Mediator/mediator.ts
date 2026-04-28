//Interface for the mediator
interface ChatMediator {
  sendMessage(message: string, user: User): void;
}
//Concrete mediator that implements the ChatMediator interface
class ChatRoom implements ChatMediator {
  private users: User[] = [];

  addUser(user: User): void {
    this.users.push(user);
  }

  sendMessage(message: string, sender: User): void {
    for (const user of this.users) {
      if (user !== sender) {
        user.receive(message, sender.name);
      }
    }
  }
}
//User class that interacts with the mediator
class User {
  constructor(
    public name: string,
    private mediator: ChatMediator
  ) {}

  send(message: string): void {
    console.log(`${this.name}: ${message}`);
    this.mediator.sendMessage(message, this);
  }

  receive(message: string, from: string): void {
    console.log(`${this.name} received from ${from}: ${message}`);
  }
}
//Client code
const room = new ChatRoom();

const denis = new User("Denis", room);
const alex = new User("Alex", room);
const john = new User("John", room);

room.addUser(denis);
room.addUser(alex);
room.addUser(john);

denis.send("Hello!");