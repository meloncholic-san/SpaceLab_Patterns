//Visitor interface
interface Visitor {
  visitDog(dog: Dog): void;
  visitCat(cat: Cat): void;
}
//Element interface
interface Animal {
  accept(visitor: Visitor): void;
}

//Concrete elements
class Dog implements Animal {
  accept(visitor: Visitor): void {
    visitor.visitDog(this);
  }

  bark(): void {
    console.log("Woof!");
  }
}

class Cat implements Animal {
  accept(visitor: Visitor): void {
    visitor.visitCat(this);
  }

  meow(): void {
    console.log("Meow!");
  }
}
//Concrete visitor
class SoundVisitor implements Visitor {
  visitDog(dog: Dog): void {
    dog.bark();
  }

  visitCat(cat: Cat): void {
    cat.meow();
  }
}

//Client code
const animals: Animal[] = [
  new Dog(),
  new Cat()
];

const visitor = new SoundVisitor();

for (const animal of animals) {
  animal.accept(visitor);
}