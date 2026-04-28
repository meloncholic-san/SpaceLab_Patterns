// Facade Pattern Example: Home Theater System
class TV {
  on() { console.log("TV on"); }
}

class SoundSystem {
  on() { console.log("Sound on"); }
}

class Lights {
  dim() { console.log("Lights dimmed"); }
}

class Netflix {
  open() { console.log("Netflix opened"); }
}
// Facade class that simplifies the interaction with the complex subsystem
class HomeTheaterFacade {
  constructor(
    private tv: TV,
    private sound: SoundSystem,
    private lights: Lights,
    private netflix: Netflix
  ) {}

  watchMovie(): void {
    this.lights.dim();
    this.tv.on();
    this.sound.on();
    this.netflix.open();

    console.log("Movie started 🍿");
  }
}
// Client code
const theater = new HomeTheaterFacade(
  new TV(),
  new SoundSystem(),
  new Lights(),
  new Netflix()
);
// Watching a movie using the facade
theater.watchMovie();

