// Facade Pattern Example: Home Theater System
var TV = /** @class */ (function () {
    function TV() {
    }
    TV.prototype.on = function () { console.log("TV on"); };
    return TV;
}());
var SoundSystem = /** @class */ (function () {
    function SoundSystem() {
    }
    SoundSystem.prototype.on = function () { console.log("Sound on"); };
    return SoundSystem;
}());
var Lights = /** @class */ (function () {
    function Lights() {
    }
    Lights.prototype.dim = function () { console.log("Lights dimmed"); };
    return Lights;
}());
var Netflix = /** @class */ (function () {
    function Netflix() {
    }
    Netflix.prototype.open = function () { console.log("Netflix opened"); };
    return Netflix;
}());
// Facade class that simplifies the interaction with the complex subsystem
var HomeTheaterFacade = /** @class */ (function () {
    function HomeTheaterFacade(tv, sound, lights, netflix) {
        this.tv = tv;
        this.sound = sound;
        this.lights = lights;
        this.netflix = netflix;
    }
    HomeTheaterFacade.prototype.watchMovie = function () {
        this.lights.dim();
        this.tv.on();
        this.sound.on();
        this.netflix.open();
        console.log("Movie started 🍿");
    };
    return HomeTheaterFacade;
}());
// Client code
var theater = new HomeTheaterFacade(new TV(), new SoundSystem(), new Lights(), new Netflix());
// Watching a movie using the facade
theater.watchMovie();
