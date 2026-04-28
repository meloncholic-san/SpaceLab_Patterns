var Config = /** @class */ (function () {
    function Config() {
        console.log("Creating Config instance...");
        this.env = "production";
        this.apiUrl = "https://api.myapp.com";
        this.debug = false;
    }
    Config.getInstance = function () {
        console.log("Requesting Config instance...");
        if (!Config.instance) {
            console.log("No instance found, creating new one");
            Config.instance = new Config();
        }
        else {
            console.log("Returning existing instance");
        }
        return Config.instance;
    };
    Config.prototype.getEnv = function () {
        return this.env;
    };
    Config.prototype.getApiUrl = function () {
        return this.apiUrl;
    };
    Config.prototype.isDebug = function () {
        return this.debug;
    };
    Config.prototype.setDebug = function (value) {
        console.log("Debug mode changed: ".concat(value));
        this.debug = value;
    };
    return Config;
}());
function moduleA() {
    var config = Config.getInstance();
    console.log("Module A ENV:", config.getEnv());
    config.setDebug(true);
}
function moduleB() {
    var config = Config.getInstance();
    console.log("Module B API:", config.getApiUrl());
    console.log("Module B DEBUG:", config.isDebug());
}
moduleA();
console.log("---------------");
moduleB();
