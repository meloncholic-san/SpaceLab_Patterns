//RealImage that loads and displays the image
var RealImage = /** @class */ (function () {
    function RealImage(filename) {
        this.filename = filename;
        console.log("Loading ".concat(filename, "..."));
    }
    RealImage.prototype.display = function () {
        console.log("Displaying ".concat(this.filename));
    };
    return RealImage;
}());
//ProxyImage that controls access to RealImage
var ProxyImage = /** @class */ (function () {
    function ProxyImage(filename) {
        this.filename = filename;
    }
    ProxyImage.prototype.display = function () {
        if (!this.realImage) {
            this.realImage = new RealImage(this.filename);
        }
        console.log("Proxy check access...");
        this.realImage.display();
    };
    return ProxyImage;
}());
//Client code
var image = new ProxyImage("photo.png");
console.log("Image created");
image.display();
image.display();
