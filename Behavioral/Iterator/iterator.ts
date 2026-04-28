//Iterator interface
interface CustomIterator<T> {
  next(): T | null;
  hasNext(): boolean;
}
//Concrete iterator for a collection of users
class UserIterator implements CustomIterator<string> {
  private index = 0;

  constructor(private collection: UserCollection) {}

  hasNext(): boolean {
    return this.index < this.collection.getItems().length;
  }

  next(): string | null {
    if (this.hasNext()) {
      return this.collection.getItems()[this.index++];
    }

    return null;
  }
}
//Collection class that holds users and creates an iterator
class UserCollection {
  private users: string[] = [];

  add(user: string): void {
    this.users.push(user);
  }

  getItems(): string[] {
    return this.users;
  }

  createIterator(): UserIterator {
    return new UserIterator(this);
  }
}
//Client code
const users = new UserCollection();

users.add("Denis");
users.add("Alex");
users.add("John");

const iterator = users.createIterator();

while (iterator.hasNext()) {
  console.log(iterator.next());
}