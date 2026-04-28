//Concrete class implementing Clone interface
var User = /** @class */ (function () {
    function User(name, age, email, role) {
        this.name = name;
        this.age = age;
        this.email = email;
        this.role = role;
    }
    User.prototype.getInfo = function () {
        return "User:\n    Name: ".concat(this.name, "\n    Age: ").concat(this.age, "\n    Email: ").concat(this.email, "\n    Role: ").concat(this.role);
    };
    User.prototype.clone = function () {
        return new User(this.name, this.age, this.email, this.role);
    };
    return User;
}());
//Creating a user and cloning it
var user1 = new User("Denis", 25, "denis@mail.com", "admin");
console.log(user1.getInfo());
var user2 = user1.clone();
user2.name = "Alex";
user2.role = "user";
console.log(user1.getInfo());
console.log(user2.getInfo());
