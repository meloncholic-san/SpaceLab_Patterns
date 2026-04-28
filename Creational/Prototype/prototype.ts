//Interforce for cloning
interface Clone<T> {
  clone(): T;
}
//Concrete class implementing Clone interface
class User implements Clone<User> {
  constructor(
    public name: string,
    public age: number,
    public email: string,
    public role: string
  ) {}

  getInfo(): string {
    return `User:
    Name: ${this.name}
    Age: ${this.age}
    Email: ${this.email}
    Role: ${this.role}`;
  }

  clone(): User {
    return new User(this.name, this.age, this.email, this.role);
  }
}
//Creating a user and cloning it
const user1 = new User("Denis",25,"denis@mail.com","admin");

console.log(user1.getInfo());

const user2 = user1.clone();
user2.name = "Alex";
user2.role = "user";

console.log(user1.getInfo());
console.log(user2.getInfo());

export {};