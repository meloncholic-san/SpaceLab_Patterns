//Concrete elements
var Dog = /** @class */ (function () {
    function Dog() {
    }
    Dog.prototype.accept = function (visitor) {
        visitor.visitDog(this);
    };
    Dog.prototype.bark = function () {
        console.log("Woof!");
    };
    return Dog;
}());
var Cat = /** @class */ (function () {
    function Cat() {
    }
    Cat.prototype.accept = function (visitor) {
        visitor.visitCat(this);
    };
    Cat.prototype.meow = function () {
        console.log("Meow!");
    };
    return Cat;
}());
//Concrete visitor
var SoundVisitor = /** @class */ (function () {
    function SoundVisitor() {
    }
    SoundVisitor.prototype.visitDog = function (dog) {
        dog.bark();
    };
    SoundVisitor.prototype.visitCat = function (cat) {
        cat.meow();
    };
    return SoundVisitor;
}());
//Client code
var animals = [
    new Dog(),
    new Cat()
];
var visitor = new SoundVisitor();
for (var _i = 0, animals_1 = animals; _i < animals_1.length; _i++) {
    var animal = animals_1[_i];
    animal.accept(visitor);
}
