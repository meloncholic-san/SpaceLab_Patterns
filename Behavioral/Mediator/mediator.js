//Concrete mediator that implements the ChatMediator interface
var ChatRoom = /** @class */ (function () {
    function ChatRoom() {
        this.users = [];
    }
    ChatRoom.prototype.addUser = function (user) {
        this.users.push(user);
    };
    ChatRoom.prototype.sendMessage = function (message, sender) {
        for (var _i = 0, _a = this.users; _i < _a.length; _i++) {
            var user = _a[_i];
            if (user !== sender) {
                user.receive(message, sender.name);
            }
        }
    };
    return ChatRoom;
}());
//User class that interacts with the mediator
var User = /** @class */ (function () {
    function User(name, mediator) {
        this.name = name;
        this.mediator = mediator;
    }
    User.prototype.send = function (message) {
        console.log("".concat(this.name, ": ").concat(message));
        this.mediator.sendMessage(message, this);
    };
    User.prototype.receive = function (message, from) {
        console.log("".concat(this.name, " received from ").concat(from, ": ").concat(message));
    };
    return User;
}());
//Client code
var room = new ChatRoom();
var denis = new User("Denis", room);
var alex = new User("Alex", room);
var john = new User("John", room);
room.addUser(denis);
room.addUser(alex);
room.addUser(john);
denis.send("Hello!");
