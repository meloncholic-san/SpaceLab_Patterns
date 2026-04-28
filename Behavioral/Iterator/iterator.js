//Concrete iterator for a collection of users
var UserIterator = /** @class */ (function () {
    function UserIterator(collection) {
        this.collection = collection;
        this.index = 0;
    }
    UserIterator.prototype.hasNext = function () {
        return this.index < this.collection.getItems().length;
    };
    UserIterator.prototype.next = function () {
        if (this.hasNext()) {
            return this.collection.getItems()[this.index++];
        }
        return null;
    };
    return UserIterator;
}());
//Collection class that holds users and creates an iterator
var UserCollection = /** @class */ (function () {
    function UserCollection() {
        this.users = [];
    }
    UserCollection.prototype.add = function (user) {
        this.users.push(user);
    };
    UserCollection.prototype.getItems = function () {
        return this.users;
    };
    UserCollection.prototype.createIterator = function () {
        return new UserIterator(this);
    };
    return UserCollection;
}());
//Client code
var users = new UserCollection();
users.add("Denis");
users.add("Alex");
users.add("John");
var iterator = users.createIterator();
while (iterator.hasNext()) {
    console.log(iterator.next());
}
