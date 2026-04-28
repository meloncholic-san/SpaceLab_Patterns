//Image interface
interface Image {
  display(): void;
}
//RealImage that loads and displays the image
class RealImage implements Image {
  constructor(private filename: string) {
    console.log(`Loading ${filename}...`);
  }

  display(): void {
    console.log(`Displaying ${this.filename}`);
  }
}
//ProxyImage that controls access to RealImage
class ProxyImage implements Image {
  private realImage?: RealImage;

  constructor(private filename: string) {}

  display(): void {
    if (!this.realImage) {
      this.realImage = new RealImage(this.filename);
    }

    console.log("Proxy check access...");
    this.realImage.display();
  }
}
//Client code
const image = new ProxyImage("photo.png");

console.log("Image created");

image.display();
image.display();